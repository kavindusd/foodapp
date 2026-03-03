const jwt=require('jsonwebtoken');

const generateToken=(id)=>{
    return jwt.sign({id},process.env.JWT_SK,
    {expiresIn:'3h'});
};

module.exports=generateToken;