import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import { handleSuccess,handleFail, handleError } from "../responseHandler/response.js";
import { jobConstant } from "../constants/jobConstant.js";
import JobProfile from "../schema/jobProfileSchema.js";
import statusCode from "../constants/statusCode.js";
import jobSchema from "../schema/jobSchema.js";
import User from "../schema/userSchema.js";
export const createJobProFile = async(req,res) => {
    try {
        const userId = req.user;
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
export const createCompanyProfile = async (req, res) => {
    try {
        const userId = req.params.id;
        const userOId = new mongoose.Types.ObjectId(userId);
        const { companyLogo, companyName, companyEmail, companyAddress, companyInformation,userType } = req.body;
        const requiredFields = ['companyLogo', 'companyName', 'companyEmail','companyAddress', 'companyInformation','userType'];
        for (const field of requiredFields) {
            if (!req.body[field]) {
                return handleFail(res, `${field} is required.`, statusCode.BAD_REQUEST);
            }
        }
        let createCompany;
         createCompany = await User.findOneAndUpdate({_id:userOId},{
            userId:userOId,
            companyLogo,
            companyName,
            companyEmail,
            companyAddress,
            companyInformation,
            userId: userOId, 
            userType
        });
        createCompany = await User.findOne({_id:userOId})
        const token = jwt.sign(
            {
              userId: createCompany._id,
              userMobileNumber: createCompany?.mobileNumber,
            },
            process.env.SECRET_KEY,
            { expiresIn: "24h" }
          );
        if (createCompany) {
            const messages = "Company profile created successfully."; 
            return handleSuccess(res, {createCompany,token}, messages, statusCode.OK);
        } else {
            return handleFail(res, "Failed to create company profile.",statusCode?.BAD_REQUEST);
        }
    } catch (error) {
        return handleFail(res, error.message, statusCode.INTERNAL_SERVER_ERROR);
    }
}
export const createJobProfileFromAdmin = async(req,res)=>{
    try {
            const userId = req.user
            const userOId = new mongoose.Types.ObjectId(userId);
            const {jobName,jobType,education,address,startingSalary,availablity,maximumSalary,totalNumberOfStaff,minimumExperience,maximumExperience,genderOfStaffShouldBe,candidateSpeakingSkillShouldBe,isWorkFromHome,jobDescriptions,image} = req.body
            const skillsArray = Array.isArray(req.body.skills) ? req.body.skills : [req.body.skills];
            const createJobProfile = await JobProfile.create({userId:userOId,jobName,jobType,availablity,education,address,startingSalary,maximumSalary,totalNumberOfStaff,minimumExperience,maximumExperience,genderOfStaffShouldBe,candidateSpeakingSkillShouldBe,isWorkFromHome,jobDescriptions,image,skills:skillsArray})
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
export const getJobListProfile = async (req, res) => {
    try {
        const userId = req.user;
        const page = parseInt(req.query.page) || 1; 
        const limit = parseInt(req.query.limit) || 10; 
        const skip = (page - 1) * limit;
        const listOfJobsProfiles = await JobProfile.find().populate("userId")
            .sort({ _id: -1 })
            .skip(skip)
            .limit(limit);
        const countListOfJobsProfiles = await listOfJobsProfiles.length;
        const totalPages = Math.ceil(countListOfJobsProfiles / limit);
        res.status(200).json({
            status: 'success',
            data: listOfJobsProfiles,
            currentPage: page,
            totalPages: totalPages,
            totalItems: countListOfJobsProfiles
        });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
}
export const getListOfJobsOfJobProvider = async(req,res)=>{
    try {
            const userId = req.user
            const userObjectId = new mongoose.Types.ObjectId(userId)
            const getLoginJobProfiles = await JobProfile.find({userId:userObjectId}).sort({_id:-1})
            if(getLoginJobProfiles)
            {
                handleSuccess(res,getLoginJobProfiles,"Your Job Listing Fetched Successfully",statusCode?.OK)
            }
            else
            {
                handleError(res,"YOur JOb Listing fetched Fail",statusCode?.BAD_REQUEST)
            }
        } catch (error) {
        handleError(res,error.message,statusCode?.INTERNAL_SERVER_ERROR)
    }
}