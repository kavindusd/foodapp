const Food = require('../models/Food');


// Create a new food item
//@route POST/api/Foods

const createFood = async (req, res) => {
    try{
        const newFood = new Food(req.body);
        const savedFood = await newFood.save();
        res.status(201).json(savedFood);
    }
    catch(error){
        res.status(400).json({ message: error.message });
    };
};


//get all food items
//@route GET/api/foods
const getFoods = async (req,res)=>{
    try{
        const foods = await Food.find();
        res.status(200).json(foods);
    }
    catch(error){
        res.status(500).json({message: error.message});
    }
};



//get food item by id
//@route GET/api/foods/:id
const getFoodById = async (req,res)=>{
    console.log("Searching for ID:", req.params.id);
    try{
        const food = await Food.findById(req.params.id.trim());
        if(food){
            res.status(200).json(food);
        }
        else{
            res.status(404).json({message: "Food not found"});
        }
    }
    catch(error){
        res.status(500).json({message: error.message});
    }
};

//update food Item
//@route PUT/api/foods/:id
const updateFood = async (req,res)=>{
    try{
        const updatedFood = await Food.findByIdAndUpdate(req.params.id, req.body, {new: true});
        if(updatedFood){
            res.status(200).json(updatedFood);
        }
        else{
            res.status(404).json({message: "Food not found"});
        }

    }
    catch(error){
        res.status(500).json({message: error.message});
    }
}

//update availity
//@route PUT/api/foods/availability/:id
const updateAvailability = async (req,res)=>{

    try{
        const updatedFood = await Food.findByIdAndUpdate(req.params.id, {isAvailable: req.body.isAvailable}, {new: true});
        if(updatedFood){
            res.status(200).json(updatedFood);
        }
        else{
            res.status(404).json({message: "Food not found"});
        }   
    }
    catch(error){
        res.status(500).json({message: error.message});
    }
}

module.exports = {createFood,getFoods, getFoodById, updateFood, updateAvailability};        