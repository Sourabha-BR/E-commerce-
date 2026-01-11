import asyncHandler from '../utils/asyncHandler.js';
import Cart from '../models/cartModel.js';
import Product from '../models/productModel.js';

// @desc    Get user cart
// @route   GET /api/cart
// @access  Private
const getCart = asyncHandler(async (req, res) => {
    const cart = await Cart.findOne({ user: req.user._id }).populate('cartItems.product');
    
    if (cart) {
        res.json(cart);
    } else {
        // Create empty cart if none exists
        const newCart = await Cart.create({
            user: req.user._id,
            cartItems: [],
            totalPrice: 0,
            totalItems: 0,
        });
        res.json(newCart);
    }
});

// @desc    Add item to cart
// @route   POST /api/cart/add
// @access  Private
const addToCart = asyncHandler(async (req, res) => {
    const { productId, qty } = req.body;
    
    const product = await Product.findById(productId);
    
    if (!product) {
        res.status(404);
        throw new Error('Product not found');
    }
    
    if (product.countInStock < qty) {
        res.status(400);
        throw new Error('Not enough stock available');
    }
    
    let cart = await Cart.findOne({ user: req.user._id });
    
    if (!cart) {
        cart = new Cart({
            user: req.user._id,
            cartItems: [],
            totalPrice: 0,
            totalItems: 0,
        });
    }
    
    const existItem = cart.cartItems.find(x => x.product.toString() === productId);
    
    if (existItem) {
        existItem.qty = Number(qty);
    } else {
        cart.cartItems.push({
            product: productId,
            name: product.name,
            image: product.image,
            price: product.price,
            countInStock: product.countInStock,
            qty: Number(qty),
        });
    }
    
    // Calculate totals
    cart.totalItems = cart.cartItems.reduce((acc, item) => acc + item.qty, 0);
    cart.totalPrice = cart.cartItems.reduce((acc, item) => acc + item.qty * item.price, 0);
    
    await cart.save();
    res.status(201).json(cart);
});

// @desc    Update cart item quantity
// @route   PUT /api/cart/update
// @access  Private
const updateCartItem = asyncHandler(async (req, res) => {
    const { productId, qty } = req.body;
    
    const cart = await Cart.findOne({ user: req.user._id });
    
    if (!cart) {
        res.status(404);
        throw new Error('Cart not found');
    }
    
    const existItem = cart.cartItems.find(x => x.product.toString() === productId);
    
    if (!existItem) {
        res.status(404);
        throw new Error('Item not found in cart');
    }
    
    const product = await Product.findById(productId);
    if (product.countInStock < qty) {
        res.status(400);
        throw new Error('Not enough stock available');
    }
    
    existItem.qty = Number(qty);
    
    // Calculate totals
    cart.totalItems = cart.cartItems.reduce((acc, item) => acc + item.qty, 0);
    cart.totalPrice = cart.cartItems.reduce((acc, item) => acc + item.qty * item.price, 0);
    
    await cart.save();
    res.json(cart);
});

// @desc    Remove item from cart
// @route   DELETE /api/cart/remove/:id
// @access  Private
const removeFromCart = asyncHandler(async (req, res) => {
    const cart = await Cart.findOne({ user: req.user._id });
    
    if (!cart) {
        res.status(404);
        throw new Error('Cart not found');
    }
    
    cart.cartItems = cart.cartItems.filter(x => x.product.toString() !== req.params.id);
    
    // Calculate totals
    cart.totalItems = cart.cartItems.reduce((acc, item) => acc + item.qty, 0);
    cart.totalPrice = cart.cartItems.reduce((acc, item) => acc + item.qty * item.price, 0);
    
    await cart.save();
    res.json(cart);
});

// @desc    Clear cart
// @route   DELETE /api/cart/clear
// @access  Private
const clearCart = asyncHandler(async (req, res) => {
    const cart = await Cart.findOne({ user: req.user._id });
    
    if (!cart) {
        res.status(404);
        throw new Error('Cart not found');
    }
    
    cart.cartItems = [];
    cart.totalItems = 0;
    cart.totalPrice = 0;
    
    await cart.save();
    res.json({ message: 'Cart cleared' });
});

export {
    getCart,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
};
