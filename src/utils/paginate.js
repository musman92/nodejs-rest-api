/**
 * Pagination utility
 * Usage: const { data, pagination } = await paginate(Model, req.query);
 */
const paginate = async (model, query = {}) => {
  const page = parseInt(query.page) || 1;
  const limit = Math.min(parseInt(query.limit) || 20, 100);
  const skip = (page - 1) * limit;

  // In a real app, replace this with your DB query
  const data = model.slice(skip, skip + limit);
  const total = model.length;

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

module.exports = paginate;
