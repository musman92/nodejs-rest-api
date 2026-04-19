const userService = require('../services/userService');

/**
 * User Controller — Request/Response layer
 * No business logic here; delegates everything to userService
 */

const getUsers = async (req, res, next) => {
  try {
    const result = await userService.getAllUsers(req.query);
    res.status(200).json({ status: 'success', ...result });
  } catch (err) { next(err); }
};

const getUser = async (req, res, next) => {
  try {
    const user = await userService.getUserById(req.params.id);
    res.status(200).json({ status: 'success', data: user });
  } catch (err) { next(err); }
};

const createUser = async (req, res, next) => {
  try {
    const user = await userService.createUser(req.validatedBody);
    res.status(201).json({ status: 'success', data: user });
  } catch (err) { next(err); }
};

const updateUser = async (req, res, next) => {
  try {
    const user = await userService.updateUser(req.params.id, req.validatedBody);
    res.status(200).json({ status: 'success', data: user });
  } catch (err) { next(err); }
};

const deleteUser = async (req, res, next) => {
  try {
    await userService.deleteUser(req.params.id);
    res.status(204).send();
  } catch (err) { next(err); }
};

module.exports = { getUsers, getUser, createUser, updateUser, deleteUser };
