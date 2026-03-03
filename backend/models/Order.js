const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
    customer:{
        name: {type: String, required: true},
        address: {type: String, required: true},
        city: {type: String, required: true},
        phone: {type: String, required: true}
    },
    items:[{
        foodId: {type: mongoose.Schema.Types.ObjectId, ref: 'Food', required: true},
        name: {type: String, required: true},
        quantity: {type: Number, required: true},
        size: {type: String, required: true, enum: ['small','medium','large']},
        price: {type: Number, required: true}

    }],
    totalAmount: {type: Number, required: true},
    orderDate: {type: Date, default: Date.now},
    paymentMethod: {type: String, required: true},
    status: {type: String, required: true, enum: ['pending','preparing','delivered'], default: 'pending'}
},
{
    timestamps: true
});

module.exports = mongoose.model('Order', OrderSchema);