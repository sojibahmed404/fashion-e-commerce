const Order = require('../models/Order');

const createOrder = async (req, res, next) => {
  try {
    const { orderItems, shippingAddress, paymentMethod, shippingFee, taxPrice } = req.body;
    if (!orderItems || orderItems.length === 0) {
      res.status(400);
      throw new Error('Order must contain at least one item.');
    }

    const totalAmount = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0) + Number(shippingFee || 0) + Number(taxPrice || 0);

    const order = await Order.create({
      user: req.user._id,
      orderItems,
      shippingAddress,
      paymentMethod,
      totalAmount,
      shippingFee,
      taxPrice,
    });

    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};

const getUserOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id).populate('orderItems.product', 'title price images');
    if (!order) {
      res.status(404);
      throw new Error('Order not found.');
    }
    if (order.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      res.status(403);
      throw new Error('Access denied.');
    }
    res.json(order);
  } catch (error) {
    next(error);
  }
};

const updateOrderStatus = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      res.status(404);
      throw new Error('Order not found.');
    }
    order.orderStatus = req.body.orderStatus || order.orderStatus;
    order.paymentStatus = req.body.paymentStatus || order.paymentStatus;
    if (order.orderStatus === 'Delivered') {
      order.isDelivered = true;
      order.deliveredAt = Date.now();
    }
    await order.save();
    res.json(order);
  } catch (error) {
    next(error);
  }
};

module.exports = { createOrder, getUserOrders, getOrderById, updateOrderStatus };
