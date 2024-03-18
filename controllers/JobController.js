import mongoose from "mongoose";
import { handleSuccess,handleFail, handleError } from "../responseHandler/response.js";
import { jobConstant } from "../constants/jobConstant.js";
import JobProfile from "../schema/jobProfileSchema.js";
import statusCode from "../constants/statusCode.js";
import jobSchema from "../schema/jobSchema.js";
import User from "../schema/userSchema.js";
export const createJobProFile = async(req,res) => {
    try {
        const userId = req.user;
        console.log(userId)
        const userOId = new mongoose.Types.ObjectId(userId);
        const { jobType, experience, education, skills, currentSalary, information, expectedSalary, availability } = req.body;
        const skillsArray = Array.isArray(req.body.skills) ? req.body.skills : [req.body.skills];
        const requiredFields = ['jobType', 'experience', 'education', 'skills', 'currentSalary', 'information', 'availability', 'expectedSalary'];
        for (const field of requiredFields) {
            if (!req.body[field]) {
                return handleFail(res, `${field} is required.`, statusCode?.BAD_REQUEST);
            }
        }
        const createJob = await jobSchema.create({ jobType, experience, education, skills:skillsArray, currentSalary, information, availability, expectedSalary, userId: userOId });
        if (createJob) {
            const messages = jobConstant?.JOB_PROFILE_CREATED;
            return handleSuccess(res, createJob, messages, statusCode?.OK);
        } else {
            return handleFail(res, jobConstant?.JOB_PROFILE_CREATION_FAIL);
        }
    } catch (error) {
        return handleFail(res, error.message, statusCode?.INTERNAL_SERVER_ERROR);
    }
}
export const createJobProfileFromAdmin = async(req,res)=>{
    try {
            const userId = req.user
            const userOId = new mongoose.Types.ObjectId(userId);
            const {jobName,jobType,education,address,startingSalary,maximumSalary,totalNumberOfStaff,minimumExperience,maximumExperience,genderOfStaffShouldBe,candidateSpeakingSkillShouldBe,isWorkFromHome,jobDescriptions,image} = req.body
            const skillsArray = Array.isArray(req.body.skills) ? req.body.skills : [req.body.skills];
            // const requiredFields = ['jobName','jobType','education','address','startingSalary','maximumSalary','totalNumberOfStaff','minimumExperience','maximumExperience','genderOfStaffShouldBe','candidateSpeakingSkillShouldBe','isWorkFromHome',,'jobDescriptions','image','skills']
            // for (const field of requiredFields) {
            //     if (!req.body[field]) {
            //         return handleFail(res, `${field} is required.`, statusCode?.BAD_REQUEST);
            //     }
            // }
            const createJobProfile = await JobProfile.create({userId:userOId,jobName,jobType,education,address,startingSalary,maximumSalary,totalNumberOfStaff,minimumExperience,maximumExperience,genderOfStaffShouldBe,candidateSpeakingSkillShouldBe,isWorkFromHome,jobDescriptions,image,skills:skillsArray})
            if(createJobProfile)
            {   
                handleSuccess(res,createJobProfile,jobConstant?.JOB_PROFILE_CREATED_SUCCESSFULLY,statusCode?.OK)
            }
            else
            {
                handleFail(res,jobConstant?.JOB_PROFILE_CREATED_FAIL,statusCode?.BAD_REQUEST)
            }
        } catch (error) {
            handleError(res,error.message,statusCode?.INTERNAL_SERVER_ERROR)
        
    }
}