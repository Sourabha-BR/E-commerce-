import express from 'express';
const router = express.Router();
import {
    getCart,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
} from '../controllers/cartController.js';
import { protect } from '../middleware/authMiddleware.js';

router.route('/').get(protect, getCart);
router.route('/add').post(protect, addToCart);
router.route('/update').put(protect, updateCartItem);
router.route('/remove/:id').delete(protect, removeFromCart);
router.route('/clear').delete(protect, clearCart);

export default router;
