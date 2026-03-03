const mongoose = require('mongoose');
const Food = require('./models/Food');
const foodData = require('./foodData');
const dotenv = require('dotenv');

dotenv.config();

mongoose.connect(process.env.MONGO_URI).then(()=>console.log('dbconnectd for seeding')).catch((err)=>console.log('db connection error: ', err));

const importData = async()=>{
    try{
        await Food.deleteMany({});
        console.log('Existing food data cleared');

        await Food.insertMany(foodData);
        console.log('Food data imported successfully');
        process.exit();
    }
    catch(error){
        console.log('Error importing data: ', error);
        process.exit(1);
    }
}

importData();