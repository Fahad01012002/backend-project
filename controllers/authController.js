const User = require('../models/User');
const bcrypt = require('bcryptjs');
const generateToken = require('../utils/generateToken');

exports.register = async (req, res) => {
    try {
        const { username, email, password, role } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Eikhane error ashhilo karon 'User' thikmoto paba jachhilo na
        const user = await User.create({ 
            username, 
            email, 
            password: hashedPassword, 
            role 
        });
        
        res.status(201).json({ 
            msg: `${user.role.charAt(0).toUpperCase() + user.role.slice(1)} Registered Successfully!` 
        });
    } catch (err) {
        res.status(400).json({ msg: err.message });
    }
};

exports.login = async (req, res) => {
    const { username, password } = req.body;
    const user = await User.findOne({ username });

    if (user && (await bcrypt.compare(password, user.password))) {
        // Jodi fixedToken null thake tobei generate hobe
        if (!user.fixedToken) {
            user.fixedToken = generateToken(user._id, user.role);
            await user.save();
        }
        res.json({ token: user.fixedToken, role: user.role });
    } else {
        res.status(401).json({ msg: "Invalid credentials" });
    }
};