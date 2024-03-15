import mongoose from "mongoose";
import { handleSuccess,handleFail } from "../responseHandler/response.js";
import { jobConstant } from "../constants/jobConstant.js";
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
