const { body, param } = require('express-validator');
const validate = require('./validate');

exports.createTodoValidation = [
    body('title', 'Title is required').notEmpty(),
    body('date', 'Valid date is required').isISO8601(),
    validate
];

exports.updateTodoValidation = [
    param('id', 'Invalid ID').isMongoId(),
    body('title').optional().notEmpty(),
    body('date').optional().isISO8601().withMessage('Invalid date format'),
    body('completed').optional().isBoolean(),
    validate
];

exports.deleteTodoValidation = [
    param('id', 'Invalid ID').isMongoId(),
    validate
];
