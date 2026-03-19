const jwt = require("jsonwebtoken");
const { blacklistModel } = require("../models/blacklist.model");

const authMiddleware = async(req,res,next)=>{
    try{

        const token = req.cookies.token;

        if(!token){
            return res.status(401).json({message:"Token not found, unauthorized"})
        }

        const blacklistedToken = await blacklistModel.findOne({token});

        if(blacklistedToken){
            return res.status(401).json({message:"Token is blacklisted, unauthorized"})
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();


    }catch(e){
        return res.status(401).json({message:"Invalid token"})
    }
}

module.exports = {
    authMiddleware
}