const mongoose = require('mongoose');

const FoodSchema = new mongoose.Schema({

    foodCode: {type: String, required: true, unique: true, uppercase: true},

    name: {type: String, required: true},

    category: {type: String, required: true, enum: ['Rices','Kottu','Noodles','Salads']},

    description: {type: String, required: true},

    price: {
        small: {type: Number, required: true},
        medium: {type: Number, required: true},
        large: {type: Number, required: true}
    },

    image: {type: String, required: true},

    isAvailable: {type: Boolean, default: true}
},
{    
    timestamps: true
}); 

module.exports = mongoose.model('Food', FoodSchema);