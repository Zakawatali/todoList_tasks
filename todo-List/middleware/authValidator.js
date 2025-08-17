const { body } = require('express-validator');
const validate = require('./validate');

exports.registerValidation = [
    body('name', 'Name is required').notEmpty(),
    body('email', 'Valid email is required').isEmail(),
    body('password', 'Password must be at least 6 characters').isLength({ min: 6 }),
    validate
];

exports.loginValidation = [
    body('email', 'Valid email is required').isEmail(),
    body('password', 'Password is required').notEmpty(),
    validate
];
