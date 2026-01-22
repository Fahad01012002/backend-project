const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true }, // Notun line
    password: { type: String, required: true },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    fixedToken: { type: String, default: null }
});

// Eita oboshoy thakte hobe
module.exports = mongoose.model('User', UserSchema);