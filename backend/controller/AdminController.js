const Admin = require('../models/Admin');
const generateToken = require('../utils/GenerateToken');


// Authenticate admin
//@route POST/api/admins/login
const authUser = async(req, res)=>{
    const {email, password}= req.body;

    const admin = await Admin.findOne({email});

    if(admin && (await admin.matchPassword(password))){
        res.json({
            _id: admin._id,
            email: admin.email,
            name: admin.name,
            role: admin.role,
            token: generateToken(admin._id)
        })
    }

    else{
        res.status(401).json({message: 'Invalid email or password'});
    }
};

// Register a new admin
//@route POST/api/admins/register
const RegisterAdmin = async(req, res)=>{

    const {name, email, role , password} = req.body;
    const adminExist = await Admin.findOne({email});

    if(adminExist){
        return res.status(400).json({message: 'Admin already exists'});
    }

    const admin = await Admin.create({name, email, role, password});

    if(admin){
        res.status(201).json({
            _id: admin._id,
            name: admin.name,
            role: admin.role,
            email: admin.email,
            token: generateToken(admin._id)
        });
    }
    else{
        res.status(400).json({message: 'Invalid admin data'});
    }

};

module.exports = {authUser, RegisterAdmin};