import mongoose from "mongoose";


const connectDB = async()=>{
    if (!process.env.MONGODB_URI) {
        console.warn("MONGODB_URI not set; skipping MongoDB connection (development mode)");
        return;
    }

    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
        });
        console.log("MongoDB connected successfully")
    } catch (error) {
        console.error("MongoDB connection failed - server will continue without database:", error.message);
        console.log("To fix: Add your IP to MongoDB Atlas whitelist or set MONGODB_URI to a local MongoDB");
        // Don't exit process, let server start without DB
    }
}

export default connectDB;