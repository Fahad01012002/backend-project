const Cart = require('../models/Cart');

// User-er jonno: Cart-e product add kora
exports.addToCart = async (req, res) => {
    const { productId } = req.body;
    let cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
        cart = await Cart.create({ user: req.user.id, products: [productId] });
    } else {
        cart.products.push(productId);
        await cart.save();
    }
    res.json({ msg: "Product added to cart", cart });
};

exports.getUserCart = async (req, res) => {
    try {
        const cart = await Cart.findOne({ user: req.user.id }).populate('products');
        if (!cart) {
            return res.status(404).json({ msg: "Your cart is empty" });
        }
        res.json(cart);
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
};

exports.getAllCarts = async (req, res) => {
    const carts = await Cart.find().populate('user', 'username').populate('products');
    res.json(carts);
};