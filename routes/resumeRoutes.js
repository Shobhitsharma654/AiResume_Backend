import express from "express";
import protect from "../middleware/auth.js";
import upload from "../config/multer.js";
import {
  createResume,
  getByIdResume,
  getPublicResumeById,
  deleteResume,
  updateResume
} from "../controllers/resumesController.js";


const resumeRouter = express.Router();


resumeRouter.post("/create",protect,createResume)
resumeRouter.put("/update",upload.single("image"),protect,updateResume);
resumeRouter.delete("/delete/:resumeId",protect,deleteResume);
resumeRouter.get("/get/:resumeId",protect,getByIdResume);
resumeRouter.get("/public/:resumeId",getPublicResumeById);

export default resumeRouter;