import imagekit from "../config/imagekit.js";
import Resume from "../models/Resume.js";
import fs from "fs";

export const createResume = async(req,res)=>{
    try{
        const userId= req.userId;
        const {title} = req.body;


        const newResume = await Resume.create({userId , title})

        return res.status(201).json({message:"Resume created succesfully" ,resume:newResume})

    }catch(error){
        return res.status(500).json({message: "Server error during resume creation"})
    }
}

export  const deleteResume = async(req,res)=>{
    try{
        const userId = req.userId;
        const { resumeId } = req.params;
       

        await Resume.findOneAndDelete({_id:resumeId,userId});

        return res.status(200).json({message:"Resume deleted successfully"})
    }catch(error){
        return res.status(500).json({message: "Server error during resume deletion"})
    }
}



export  const getByIdResume = async(req,res)=>{
    try{
        const userId = req.userId;
        const resumeId = req.params;

        const resume = await Resume.findOne({userId , _id:resumeId});

        if(!resume){
            return res.status(404).json({message:"Resume not found"})
        }

        resume.__v = undefined;
        resume.createdAt=undefined;
        resume.updatedAt=undefined;
        return res.status(200).json({message:"Resume fetched successfully", resume})
    }catch(error){
        return res.status(500).json({message: "Server error during resume deletion"})
    }
}

export const getPublicResumeById = async(req,res)=>{
try{
    const {resumeId} = req.params;
    const resume = await Resume.findOne({public:true, _id:resumeId});
    if(!resume){
        return res.status(404).json({message:"Public resume not found"})
    }
    return res.status(200).json({message:"Public resume fetched successfully", resume})
}catch(error){
    return res.status(500).json({message: "Server error during fetching public resume"})
}
}


export const updateResume = async(req,res)=>{
    try{
        
        const {resumeId, resumeData, removeBackground} = req.body;
        const image = req.file;

        let resumeDataCopy;
        if(typeof resumeData === "string"){
            resumeDataCopy = await JSON.parse(resumeData)
        }else{
            resumeDataCopy = structuredClone(resumeData)
        }

        delete resumeDataCopy._id;

if (!resumeDataCopy.personal_info) {
  resumeDataCopy.personal_info = {};
}

        if(image){
const imageBufferData = fs.createReadStream(image.path);

            const response = await imagekit.files.upload({
                file: imageBufferData,
                fileName:"resume.png",
                folder:"user-resumes",
                transformation:{
                    pre:'w-300,h-300,ffo-FontFace,z-0.75' +(removeBackground ? ",e-background_removal" : "")
                }
            });

            resumeDataCopy.personal_info.image = response.url
        }  

 const updatedResume = await Resume.findByIdAndUpdate(
      resumeId,
      resumeDataCopy,
      { new: true }
    );

        return res.status(200).json({message:"Resume Saved successfully" , resume: updatedResume})
    }catch (error) {
    console.log("ERROR 👉", error);
    res.status(500).json({ message: error.message });
    }
    }


// export const updateResume = async (req, res) => {
//   try {
//     const resumeId = req.body.resumeId;

//     if (!resumeId) {
//       return res.status(400).json({ message: "Invalid Resume ID ❌" });
//     }

//     const resumeData = JSON.parse(req.body.resumeData);

//     // 🔥 FIX HERE
//     delete resumeData._id;

//     const updatedResume = await Resume.findByIdAndUpdate(
//       resumeId,
//       resumeData,
//       { new: true }
//     );

//     if (!updatedResume) {
//       return res.status(404).json({ message: "Resume not found ❌" });
//     }

//     if (req.file) {
//       updatedResume.personal_info.image = req.file.path;
//       await updatedResume.save();
//     }

//     res.json({
//       message: "Resume updated successfully ✅",
//       resume: updatedResume
//     });

//   } catch (error) {
//     console.log("ERROR 👉", error);
//     res.status(500).json({ message: error.message });
//   }
// };
