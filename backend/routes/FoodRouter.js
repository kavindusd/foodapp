const express = require('express');
const router = express.Router();
const {createFood, getFoods,getFoodById,updateFood,updateAvailability} = require('../controller/FoodController');

// Create a new food item
router.post('/', createFood);
router.get('/', getFoods);
router.get('/:id', getFoodById);
router.put('/:id', updateFood);
router.put('/availability/:id', updateAvailability);

module.exports = router;
