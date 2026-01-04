import express from 'express';
import { Product } from '../models/index.js';

const router = express.Router();

// Create a new product
router.post('/create', async (req, res) => {
    try {
        const productData = req.body;
        // Simple mock for authentication identification if needed
        // In a real app, you'd get this from the decoded token
        const product = await Product.create(productData);
        res.status(201).json({ success: true, product });
    } catch (err) {
        console.error('Error creating product:', err);
        res.status(500).json({ success: false, error: err.message });
    }
});

// Get all products (or products for a specific artist)
router.get('/my-products', async (req, res) => {
    try {
        // For now, return all products as we don't have a strict user-id link in the DB yet
        // The requester typically filters by artist name if needed
        const products = await Product.findAll();
        res.json(products);
    } catch (err) {
        console.error('Error fetching products:', err);
        res.status(500).json({ success: false, error: err.message });
    }
});

// Get single product by ID
router.get('/get/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findByPk(id);
        if (!product) {
            return res.status(404).json({ success: false, error: 'Product not found' });
        }
        res.json(product);
    } catch (err) {
        console.error('Error fetching product:', err);
        res.status(500).json({ success: false, error: err.message });
    }
});

// Update a product
router.put('/update/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const productData = req.body;
        const [updated] = await Product.update(productData, { where: { id } });
        if (updated) {
            const updatedProduct = await Product.findByPk(id);
            return res.json({ success: true, product: updatedProduct });
        }
        throw new Error('Product not found');
    } catch (err) {
        console.error('Error updating product:', err);
        res.status(500).json({ success: false, error: err.message });
    }
});

// Delete a product
router.delete('/delete/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await Product.destroy({ where: { id } });
        if (deleted) {
            return res.json({ success: true, message: 'Product deleted' });
        }
        throw new Error('Product not found');
    } catch (err) {
        console.error('Error deleting product:', err);
        res.status(500).json({ success: false, error: err.message });
    }
});

export default router;
