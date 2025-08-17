const User = require('../models/User');
const jwt = require('jsonwebtoken');

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '1d' });

exports.registerUser = async (req, res, next) => {
    const { name, email, password } = req.body;
    try {
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ message: 'User already exists' });

        user = new User({ name, email, password });
        await user.save();

        res.status(201).json({ 
            message: 'User registered successfully',  // <-- Added message
            token: generateToken(user._id) 
        });
    } catch (err) {
        next(err);
    }
};

exports.loginUser = async (req, res, next) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user || !(await user.matchPassword(password))) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        res.json({ 
            message: 'User logged in successfully', // Added message
            user: {
                name: user.name,
                email: user.email
            },
            token: generateToken(user._id)
        });
    } catch (err) {
        next(err);
    }
};

