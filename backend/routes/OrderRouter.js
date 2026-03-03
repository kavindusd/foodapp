const express = require('express');
const router = express.Router();
const {createOrder, getOrders, getOrderById, getOrderStatus, updateOrderStatus,deleteOrder}= require('../controller/OrderController');

router.post('/', createOrder);
router.get('/', getOrders);
router.get('/status', getOrderStatus);
router.get('/:id', getOrderById);
router.put('/status/:id', updateOrderStatus);
router.delete('/:id', deleteOrder);

module.exports = router;