const Wishlist = require('../models/Wishlist');

exports.toggleWishlist = async (req, res) => {
    try {
        const { productId } = req.body;
        let wishlist = await Wishlist.findOne({ user: req.user.id });

        if (!wishlist) {
            wishlist = await Wishlist.create({ user: req.user.id, products: [productId] });
        } else {
            const isExist = wishlist.products.includes(productId);
            if (isExist) wishlist.products = wishlist.products.filter(p => p.toString() !== productId);
            else wishlist.products.push(productId);
            await wishlist.save();
        }
        res.json({ msg: "Wishlist updated", wishlist });
    } catch (err) { res.status(500).json({ msg: err.message }); }
};

exports.getWishlist = async (req, res) => {
    const wishlist = await Wishlist.findOne({ user: req.user.id }).populate('products');
    res.json(wishlist || { products: [] });
};