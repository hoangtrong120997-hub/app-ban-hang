const mongoose = require('mongoose');
const Product = require('../models/Product');

const productFields = ['name', 'price', 'category', 'imageUrl', 'description', 'stock'];

function productInput(body = {}) {
  return Object.fromEntries(
    productFields
      .filter((field) => Object.prototype.hasOwnProperty.call(body, field))
      .map((field) => [field, body[field]])
  );
}

async function listProducts(req, res, next) {
  try {
    const filter = {};
    if (req.query.search) {
      const search = String(req.query.search).trim();
      if (search) {
        const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        filter.name = { $regex: escapedSearch, $options: 'i' };
      }
    }
    if (req.query.category) {
      filter.category = String(req.query.category).trim();
    }

    const products = await Product.find(filter).sort({ createdAt: -1 });
    return res.json({ products });
  } catch (error) {
    return next(error);
  }
}

async function getProduct(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid product ID.' });
    }
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }
    return res.json({ product });
  } catch (error) {
    return next(error);
  }
}

async function createProduct(req, res, next) {
  try {
    const product = await Product.create({ ...productInput(req.body), createdBy: req.user._id });
    return res.status(201).json({ product });
  } catch (error) {
    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({ message: error.message });
    }
    return next(error);
  }
}

async function updateProduct(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid product ID.' });
    }
    const updates = productInput(req.body);
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: 'At least one product field must be provided.' });
    }
    const product = await Product.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true
    });
    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }
    return res.json({ product });
  } catch (error) {
    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({ message: error.message });
    }
    return next(error);
  }
}

async function deleteProduct(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid product ID.' });
    }
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }
    return res.json({ message: 'Product deleted successfully.' });
  } catch (error) {
    return next(error);
  }
}

module.exports = { listProducts, getProduct, createProduct, updateProduct, deleteProduct };
