const express = require('express');
const { protect, adminOnly } = require('../middleware/auth');
const { createOrder, getUserOrders, getOrderById, updateOrderStatus } = require('../controllers/orderController');

const router = express.Router();

router.post('/', protect, createOrder);
router.get('/user', protect, getUserOrders);
router.get('/:id', protect, getOrderById);
router.put('/:id/status', protect, adminOnly, updateOrderStatus);

module.exports = router;
