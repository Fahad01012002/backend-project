const Product = require('../models/Product');

exports.addProduct = async (req, res) => {
    const product = await Product.create(req.body);
    res.json(product);
};

exports.getProducts = async (req, res) => {
    const products = await Product.find();
    res.json(products);
};

// --- Noutun Feedback Logic ---
exports.addProductReview = async (req, res) => {
    try {
        const { rating, comment } = req.body;
        const product = await Product.findById(req.params.id);

        if (product) {
            const review = {
                user: req.user.id,
                username: req.user.username,
                rating: Number(rating),
                comment
            };
            product.reviews.push(review);
            await product.save();
            res.status(201).json({ msg: "Review added!" });
        } else {
            res.status(404).json({ msg: "Product not found" });
        }
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
};

exports.updateProduct = async (req, res) => {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(product);
};

exports.deleteProduct = async (req, res) => {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ msg: "Deleted" });
};