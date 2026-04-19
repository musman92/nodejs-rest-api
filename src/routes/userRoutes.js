const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');
const auth = require('../middleware/auth');
const validate = require('../middleware/validate');
const { createUserSchema, updateUserSchema } = require('../validators/userValidator');

/**
 * User Routes — /api/v1/users
 */

// Public
router.post('/', validate(createUserSchema), userController.createUser);

// Protected
router.get('/', auth, userController.getUsers);
router.get('/:id', auth, userController.getUser);
router.patch('/:id', auth, validate(updateUserSchema), userController.updateUser);
router.delete('/:id', auth, userController.deleteUser);

module.exports = router;
