const Cart = require('../models/Cart');
const mongoose = require('mongoose');

exports.addToCart = async (req, res) => {
    try {
        const { productId, quantity = 1 } = req.body;
        const userId = req.user.id;

        let cart = await Cart.findOne({ user: userId });

        if (!cart) {
            // Jodi cart na thake, noutun cart banabo
            cart = new Cart({
                user: userId,
                products: [{ productId, quantity }]
            });
        } else {
            // Jodi cart thake, check korbo product-ta agei ache kina
            const productIndex = cart.products.findIndex(p => 
                p.productId.toString() === productId // ID match korchi
            );

            if (productIndex > -1) {
                // Product thakle shudhu quantity barabo
                cart.products[productIndex].quantity += quantity;
            } else {
                // Product na thakle noutun kore push korbo
                cart.products.push({ productId, quantity });
            }
        }

        await cart.save();
        res.status(200).json({ msg: "Added successfully", cart });
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
};

exports.removeFromCart = async (req, res) => {
    try {
        const { productId } = req.body;
        let cart = await Cart.findOne({ user: req.user.id });

        if (cart) {
            // Oi product-ta bade baki shob product niye noutun array banano
            cart.products = cart.products.filter(p => p.productId.toString() !== productId);
            await cart.save();
            res.json({ msg: "Product removed from cart", cart });
        } else {
            res.status(404).json({ msg: "Cart not found" });
        }
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
};

exports.decrementQuantity = async (req, res) => {
    try {
        const { productId } = req.body;
        let cart = await Cart.findOne({ user: req.user.id });

        if (!cart) return res.status(404).json({ msg: "Cart not found" });

        const productIndex = cart.products.findIndex(p => p.productId.toString() === productId);

        if (productIndex > -1) {
            // Jodi quantity 1-er beshi thake, komabo
            if (cart.products[productIndex].quantity > 1) {
                cart.products[productIndex].quantity -= 1;
            } else {
                // Jodi quantity 1 thake, tobe product-ta cart theke remove korbo
                cart.products.splice(productIndex, 1);
            }
            await cart.save();
            res.json({ msg: "Quantity updated", cart });
        } else {
            res.status(404).json({ msg: "Product not in cart" });
        }
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
};

exports.getUserCart = async (req, res) => {
    try {
        // user: req.user.id diye khujbo ebong productId-r bhetor name, price, image anbo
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