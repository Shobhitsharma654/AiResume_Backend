

import Resume from "../models/Resume.js";
import User from "../models/Usermodel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"


const generateToken = (userId)=>{
    const token = jwt.sign({userId}, process.env.JWT_SECRET , {expiresIn:"14d"})
    return token;
}

export const registerUser = async(req,res)=>{
    try {
        const {name,email,password} = req.body;
        if(!name || !email || !password){
            return res.status(400).json({message:"Please fill all the fields"})
        }

        // Check if user already exists
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message:"User already exists"})
        }

        // Hash password
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // Create new user
        const newUser = new User({
            name,
            email,
            password: hashedPassword
        });

        await newUser.save();


        const token = generateToken(newUser._id);
        newUser.password = undefined;

        res.status(201).json({
            message: "User registered successfully",
            token,
            user:newUser
        });
        console.log("REGISTER API HIT");
    } catch (error) {
        console.error("Registration error:", error);
        res.status(500).json({message: "Server error during registration"})
    }
}

export const loginUser = async(req,res)=>{
    try {
        const {email,password} = req.body;
        if(!email || !password){
            return res.status(400).json({message:"Please provide email and password"})
        }

        // Find user by email
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({message:"Invalid credentials"})
        }

        // Check password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if(!isPasswordValid){
            return res.status(400).json({message:"Invalid credentials"})
        }

        // Generate JWT token
 const token = generateToken(user._id);
        user.password=undefined;

        res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });
    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({message: "Server error during login"})
    }
}

// get user by id

export const getUserById = async(req,res)=>{
    try{
        const userId = req.userId;


        const user = await User.findById(userId)
        if(!user){
            return res.status(404).json({message:"User not found"})
        }
        user.password = undefined; // Hide password
        res.status(200).json({user})
    }catch(error){
        console.error("Get user error:", error);
        res.status(500).json({message: "Server error during fetching user"})        
    }
}



export const getUserResumes = async(req,res)=>{
    try{
        const userId = req.userId;
        const resumes = await Resume.find({userId});
        return res.status(200).json({resumes})
    }
catch(error){
    return res.status(500).json({message: "Server error during fetching resumes"})
}
}


export const logoutUser = async(req,res)=>{
    try {
        // For stateless JWT, logout is handled on client side
        // Just send success response
        res.status(200).json({
            message: "Logout successful"
        });
    } catch (error) {
        console.error("Logout error:", error);
        res.status(500).json({message: "Server error during logout"})
    }
}



