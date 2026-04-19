const User = require('../models/User');
const AppError = require('../utils/AppError');

/**
 * User Service — Business logic layer
 * Uses Mongoose for all DB operations
 */

const getAllUsers = async (query = {}) => {
  const page = parseInt(query.page) || 1;
  const limit = Math.min(parseInt(query.limit) || 20, 100);
  const skip = (page - 1) * limit;

  const [data, total] = await Promise.all([
    User.find().skip(skip).limit(limit).lean(),
    User.countDocuments(),
  ]);

  return {
    data,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  };
};

const getUserById = async (id) => {
  const user = await User.findById(id).lean();
  if (!user) throw new AppError('User not found', 404);
  return user;
};

const createUser = async (data) => {
  const exists = await User.findOne({ email: data.email });
  if (exists) throw new AppError('Email already in use', 409);
  const user = await User.create(data);
  return user;
};

const updateUser = async (id, data) => {
  const user = await User.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  }).lean();
  if (!user) throw new AppError('User not found', 404);
  return user;
};

const deleteUser = async (id) => {
  const user = await User.findByIdAndDelete(id);
  if (!user) throw new AppError('User not found', 404);
};

module.exports = { getAllUsers, getUserById, createUser, updateUser, deleteUser };
