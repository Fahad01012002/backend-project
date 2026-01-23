const Cart = require('../models/Cart');

exports.addToCart = async (req, res) => {
    try {
        const { productId, quantity = 1 } = req.body;
        let cart = await Cart.findOne({ user: req.user.id });

        if (!cart) {
            cart = await Cart.create({ user: req.user.id, products: [{ productId, quantity }] });
        } else {
            const productIndex = cart.products.findIndex(p => p.productId.toString() === productId);
            if (productIndex > -1) {
                cart.products[productIndex].quantity += quantity;
            } else {
                cart.products.push({ productId, quantity });
            }
            await cart.save();
        }
        res.json({ msg: "Product added to cart", cart });
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
};

exports.getUserCart = async (req, res) => {
    try {
        const cart = await Cart.findOne({ user: req.user.id }).populate('products.productId');
        if (!cart) return res.status(404).json({ msg: "Cart is empty" });
        res.json(cart);
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
};

exports.getAllCarts = async (req, res) => {
    const carts = await Cart.find().populate('user', 'username').populate('products.productId');
    res.json(carts);
};