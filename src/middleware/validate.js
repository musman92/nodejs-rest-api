/**
 * Zod Validation Middleware Factory
 * Usage: router.post('/users', validate(createUserSchema), controller)
 */
const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({
      status: 'error',
      message: 'Validation failed',
      errors: result.error.flatten(),
    });
  }
  req.validatedBody = result.data;
  next();
};

module.exports = validate;
