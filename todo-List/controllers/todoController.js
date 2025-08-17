const Todo = require('../models/Todo');

exports.getTodos = async (req, res, next) => {
    try {
        const todos = await Todo.find({ user: req.user._id });
        res.json(todos);
    } catch (err) { next(err); }
};

exports.createTodo = async (req, res, next) => {
    try {
        const todo = new Todo({ ...req.body, user: req.user._id });
        await todo.save();
        res.status(201).json(todo);
    } catch (err) { next(err); }
};

exports.updateTodo = async (req, res, next) => {
    try {
        const todo = await Todo.findOneAndUpdate(
            { _id: req.params.id, user: req.user._id },
            req.body,
            { new: true }
        );
        if (!todo) return res.status(404).json({ message: 'Todo not found' });

        res.json({
            message: 'Todo updated successfully', // Added message
            todo
        });
    } catch (err) {
        next(err);
    }
};


exports.deleteTodo = async (req, res, next) => {
    try {
        const todo = await Todo.findOneAndDelete({ _id: req.params.id, user: req.user._id });
        if (!todo) return res.status(404).json({ message: 'Todo not found' });
        res.json({ message: 'Todo deleted' });
    } catch (err) { next(err); }
};
