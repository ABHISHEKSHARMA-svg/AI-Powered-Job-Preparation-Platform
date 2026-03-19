const { userModel } = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { blacklistModel } = require("../models/blacklist.model");    

const register = async (req, res) => {
    try {

        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({ message: "All fields are required" })
        }

        const user = await userModel.findOne({ 
            $or:[
                {email},
                {username}
            ]
         });

        if (user) {
            return res.status(400).json({ message: "Account already exists with this email" })
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await userModel.create({
            username,
            email,
            password: hashedPassword
        })

        const token = jwt.sign({userId:newUser._id , username:newUser.username}, process.env.JWT_SECRET, {expiresIn:"7d"})

        res. cookie("token",token)


        return res.status(201).json({
            message: "User registered successfully",
           user:{
            id:newUser._id,
            username:newUser.username,
            email:newUser.email
           }
        })

    } catch (e) {

        return res.status(500).json({
            message: "Something went wrong",
            error: e.message
        })

    }
}

const login = async(req,res)=>{
    try{

        const {email, password}= req.body;

        if(!email  || !password){
            return res.status(400).json({message:"All fields are required"})
        }

        const user = await userModel.findOne({email}).select("+password");
        if(!user){
            return res.status(400).json({message:"Invalid email or password"})
        }

        const ispassword = await bcrypt.compare(password , user.password);
        if(!ispassword){
            return res.status(400).json({message:"Invalid email or password"})
        }

        const token = jwt.sign({userId:user._id , username:user.username}, process.env.JWT_SECRET, {expiresIn:"7d"})
        res. cookie("token",token)

        return res.status(200).json({
            message: "User logged in successfully",
           user:{
            id:user._id,
            username:user.username,
            email:user.email
           }
        })



    }catch(e){
        return res.status(500).json({
            message: "Something went wrong",
            error: e.message
        })
    }
    
}

const logout = async(req,res)=>{
    try{

        const token = req.cookies.token;

        

        if(token){
            await blacklistModel.create({token})
        }
        res.clearCookie("token")
        return res.status(200).json({message:"User logged out successfully"})

    }catch(e){
        return res.status(500).json({
            message: "Something went wrong",
            error: e.message
        })
    }
}

const getMe = async(req,res)=>{
    try{

        const user = await userModel.findById(req.user.userId);

        res.status(200).json({
            message:"User details fetched successfully",
            id:user._id,
            username:user.username,
            email:user.email
        })

    }catch(e){
        return res.status(500).json({
            message: "Something went wrong",
            error: e.message
        })
    }
}

module.exports = { register, login, logout, getMe }