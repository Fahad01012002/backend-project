const jwt = require('jsonwebtoken');

const generateToken = (id, role) => {
    // Eikhane amra token generate korchi
    return jwt.sign({ id, role }, process.env.JWT_SECRET);
};

module.exports = generateToken;