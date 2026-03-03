const express = require('express');
const cors = require('cors');
require('dotenv').config();
const mongoose = require('mongoose');   

const app = express();
const PORT = process.env.PORT || 5000;

//import routes
const foodRoutes = require('./routes/FoodRouter');
const orderRoutes = require('./routes/OrderRouter');
const contactRoutes = require('./routes/ContactRouter');
const adminRoutes = require('./routes/AdminRouter');

app.use(cors());
app.use(express.json());


//use routes
app.use('/api/foods', foodRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/api/admins', adminRoutes);

const MONGO_URI = process.env.MONGO_URI;

const connectDB = async () => {
    try{
        await mongoose.connect(MONGO_URI);
        console.log('MongoDB connected');
    }
    catch(error){
        console.log("DB connection error: ", error);
        process.exit(1);

    }
};

console.log("Connecting to:", process.env.MONGO_URI);
connectDB();

app.get('/',(req,res)=>{
    res.send('Back end api is running');
});


app.listen(PORT);

