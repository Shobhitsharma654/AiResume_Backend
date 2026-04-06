import express from "express";
import {getUserById, getUserResumes, registerUser, loginUser, logoutUser } from "../controllers/userController.js";
import protect from "../middleware/auth.js";
const userRouter = express.Router();

// Public routes
userRouter.post('/register', registerUser);
userRouter.post('/login', loginUser);

// Protected routes (require authentication)
userRouter.post('/logout' ,logoutUser);

// Get current user profile (protected)
userRouter.get('/data',protect, getUserById
);

userRouter.get('/resumes', protect, getUserResumes);

export default userRouter;