const Order = require('../models/Order');
const Cart = require('../models/Cart');

exports.createOrder = async (req, res) => {
    try {
        const cart = await Cart.findOne({ user: req.user.id }).populate('products.productId');
        if (!cart || cart.products.length === 0) return res.status(400).json({ msg: "Cart empty" });

        const totalAmount = cart.products.reduce((acc, item) => acc + (item.productId.price * item.quantity), 0);

        const newOrder = await Order.create({
            user: req.user.id,
            products: cart.products.map(p => ({ productId: p.productId._id, quantity: p.quantity })),
            totalAmount
        });

        await Cart.findOneAndDelete({ user: req.user.id });
        res.status(201).json({ msg: "Order placed!", order: newOrder });
    } catch (err) { res.status(500).json({ msg: err.message }); }
};

exports.getMyOrders = async (req, res) => {
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(orders);
};