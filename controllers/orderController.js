const Order = require('../models/Order');
const Cart = require('../models/Cart');

exports.createOrder = async (req, res) => {
    try {
        // 1. User-er cart ana ebong product details populate kora
        const cart = await Cart.findOne({ user: req.user.id }).populate('products.productId');
        
        if (!cart || cart.products.length === 0) {
            return res.status(400).json({ msg: "Your cart is empty" });
        }

        // 2. Filter kora: Jodi database-e product na thake, tobe sheta bad jabe
        const validProducts = cart.products.filter(item => item.productId !== null);

        if (validProducts.length === 0) {
            return res.status(400).json({ msg: "None of the products in your cart exist anymore." });
        }

        // --- NEW: Stock Validation Block ---
        for (const item of validProducts) {
            if (item.quantity > item.productId.stock) {
                return res.status(400).json({ 
                    msg: `Sorry, only ${item.productId.stock} units of ${item.productId.name} are available.` 
                });
            }
        }
        // ------------------------------------

        // 3. Total amount calculate kora
        const totalAmount = validProducts.reduce((acc, item) => {
            return acc + (item.productId.price * item.quantity);
        }, 0);

        // 4. Order create kora
        const newOrder = await Order.create({
            user: req.user.id,
            products: validProducts.map(p => ({
                productId: p.productId._id,
                quantity: p.quantity
            })),
            totalAmount
        });

        // --- NEW: Stock Update Block ---
        // Order hoye gele database theke stock komiye deya
        for (const item of validProducts) {
            item.productId.stock -= item.quantity;
            await item.productId.save(); 
        }
        // -------------------------------

        // 5. Cart khali kora
        await Cart.findOneAndDelete({ user: req.user.id });

        res.status(201).json({ msg: "Order placed successfully", order: newOrder });
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
};

exports.getMyOrders = async (req, res) => {
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(orders);
};