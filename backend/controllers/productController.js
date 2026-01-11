import asyncHandler from '../utils/asyncHandler.js';
import Product from '../models/productModel.js';

// @desc    Fetch all products with filtering and pagination
// @route   GET /api/products
// @access  Public
const getProducts = asyncHandler(async (req, res) => {
    const pageSize = 12;
    const page = Number(req.query.pageNumber) || 1;
    
    const keyword = req.query.keyword
        ? {
              name: {
                  $regex: req.query.keyword,
                  $options: 'i',
              },
          }
        : {};
    
    const category = req.query.category ? { category: req.query.category } : {};
    const brand = req.query.brand ? { brand: req.query.brand } : {};
    
    const priceFilter = {};
    if (req.query.minPrice) {
        priceFilter.$gte = Number(req.query.minPrice);
    }
    if (req.query.maxPrice) {
        priceFilter.$lte = Number(req.query.maxPrice);
    }
    const price = Object.keys(priceFilter).length > 0 ? { price: priceFilter } : {};
    
    const sortBy = req.query.sortBy || 'createdAt';
    const sortOrder = req.query.sortOrder === 'asc' ? 1 : -1;
    
    const count = await Product.countDocuments({ ...keyword, ...category, ...brand, ...price });
    const products = await Product.find({ ...keyword, ...category, ...brand, ...price })
        .sort({ [sortBy]: sortOrder })
        .limit(pageSize)
        .skip(pageSize * (page - 1));
    
    res.json({
        products,
        page,
        pages: Math.ceil(count / pageSize),
        total: count,
    });
});

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (product) {
        res.json(product);
    } else {
        res.status(404);
        throw new Error('Product not found');
    }
});

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = asyncHandler(async (req, res) => {
    const {
        name,
        description,
        price,
        image,
        category,
        brand,
        countInStock,
        featured,
        tags
    } = req.body;

    const product = new Product({
        name,
        description,
        price,
        image,
        category,
        brand,
        countInStock,
        featured: featured || false,
        tags: tags || [],
        user: req.user ? req.user._id : null, // Make user optional for admin
        numReviews: 0,
        rating: 0
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
});

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = asyncHandler(async (req, res) => {
    const {
        name,
        price,
        description,
        image,
        brand,
        category,
        countInStock,
        featured,
        tags
    } = req.body;

    const product = await Product.findById(req.params.id);

    if (product) {
        product.name = name || product.name;
        product.price = price || product.price;
        product.description = description || product.description;
        product.image = image || product.image;
        product.brand = brand || product.brand;
        product.category = category || product.category;
        product.countInStock = countInStock !== undefined ? countInStock : product.countInStock;
        product.featured = featured !== undefined ? featured : product.featured;
        product.tags = tags || product.tags;

        const updatedProduct = await product.save();
        res.json(updatedProduct);
    } else {
        res.status(404);
        throw new Error('Product not found');
    }
});

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (product) {
        await Product.findByIdAndDelete(req.params.id);
        res.json({ message: 'Product removed' });
    } else {
        res.status(404);
        throw new Error('Product not found');
    }
});

// @desc    Get all categories
// @route   GET /api/products/categories
// @access  Public
const getCategories = asyncHandler(async (req, res) => {
    const categories = await Product.distinct('category');
    res.json(categories);
});

// @desc    Get all brands
// @route   GET /api/products/brands
// @access  Public
const getBrands = asyncHandler(async (req, res) => {
    const brands = await Product.distinct('brand');
    res.json(brands);
});

// @desc    Get featured products
// @route   GET /api/products/featured
// @access  Public
const getFeaturedProducts = asyncHandler(async (req, res) => {
    const products = await Product.find({ featured: true }).limit(8);
    res.json(products);
});

export { 
    getProducts, 
    getProductById, 
    createProduct, 
    updateProduct, 
    deleteProduct,
    getCategories,
    getBrands,
    getFeaturedProducts
};
