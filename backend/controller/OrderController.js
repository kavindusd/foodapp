const { create } = require('../models/Admin');
const Order = require('../models/Order');


// Create a new order
//@route POST/api/orders
const createOrder = async (req, res) => {

    try{
        const newOrder = new Order(req.body);
        const savedOrder = await newOrder.save();
        res.status(201).json({message: 'Order created successfully', order: savedOrder});
    }
    catch(error){
        res.status(400).json({message: error.message});
    }
};

//get all orders
//@route GET/api/orders
const getOrders = async (req, res) => {
    try{
        const orders = await Order.find()
            .populate('items.foodId', 'foodCode size')
            .sort({orderDate: -1});
        res.status(200).json(orders);
    }
    catch(error){
        res.status(500).json({message: error.message});
    }
};

//get order by id
//@route GET/api/orders/:id
const getOrderById = async (req, res) => {
    try{
        const order = await Order.findById(req.params.id.trim());
        if(order){
            res.status(200).json(order);
        }else{
            res.status(404).json({message: 'Order not found'});
        }
    }
    catch(error){
        res.status(500).json({message: error.message});
    }
};

//get order status
//@route GET/api/orders/status
const getOrderStatus = async (req, res) => {
    try{
        const pendingCount = await Order.countDocuments({status: 'pending'});
        const preparingCount = await Order.countDocuments({status: 'preparing'});
        const deliveredCount = await Order.countDocuments({status: 'delivered'});
        res.status(200).json({
            pending: pendingCount,
            preparing: preparingCount,
            delivered: deliveredCount
        });

    }
    catch(error){
        res.status(500).json({message: error.message});
    }
};

//update order status
//@route PUT/api/orders/status/:id

const updateOrderStatus = async (req, res) => {
    try{
        const updateOrder = await Order.findByIdAndUpdate(req.params.id, {status: req.body.status}, {new: true});
        res.status(200).json(updateOrder);
    }
    catch(error){
        res.status(500).json({message: error.message});
    }
};

//delete order
//@route DELETE/api/orders

const deleteOrder = async (req, res) =>{
    try{
        const deleteOrder = await Order.findByIdAndDelete(req.params.id);
        res.status(200).json({message: 'Order deleted successfully'});
    }
    catch(error){
        res.status(500).json({message: error.message});
    }
}

module.exports = {createOrder, getOrders, getOrderById, getOrderStatus, updateOrderStatus, deleteOrder}; 