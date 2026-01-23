const Message = require('../models/Message');

exports.sendMessage = async (req, res) => {
    try {
        const { subject, message } = req.body;
        const newMessage = await Message.create({ user: req.user.id, subject, message });
        res.status(201).json({ msg: "Sent to Admin!", newMessage });
    } catch (err) { res.status(500).json({ msg: err.message }); }
};

exports.getAdminMessages = async (req, res) => {
    const messages = await Message.find().populate('user', 'username email');
    res.json(messages);
};