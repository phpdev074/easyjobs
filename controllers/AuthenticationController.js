import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import User from "../schema/userSchema.js";
import { generateOTP } from "../utils/generateOtp.js";
import userConstantMessages from "../constants/usersConstantMessage.js";
import statusCode from "../constants/statusCode.js";
import { handleSuccess,handleFail,handleError } from "../responseHandler/response.js";
export const loginUser = async(req,res)=>{
    try {
            const {mobileNumber,deviceId,deviceToken} = req.body 
            const otp = generateOTP();
            const createUser = await User.create({mobileNumber,deviceToken,deviceId,otp})
            if(createUser)
            {
                const message = userConstantMessages?.OTP_SENT
                handleSuccess(res,createUser,message,statusCode?.OK)
            }
            else
            {
                const message  = userConstantMessages?.OTP_SENT_FAIL
                handleFail(res,message,statusCode?.BAD_REQUEST)
            }

    } catch (error) {
        const message = error.message
        handleError(res,message,statusCode?.INTERNAL_SERVER_ERROR)
    }
}
export const verifyOtp = async(req,res)=>{
        try {
                const userId = req.query.id
                const {otp} = req.body
                const userObjectId = mongoose.Types.ObjectId(userId)
                const findUserId = await User.findOne({_id:userObjectId})
                if(findUserId)
                {
                    if(findUserId?.otp === otp)
                    {
                        const message = userConstantMessages?.OTP_VERIFY_SUCCESSFULLY
                        const token = jwt.sign({ userId: findUserId._id, userMobileNumber: findUserId?.mobileNumber }, process.env.SECRET_KEY, { expiresIn: '24h' });
                        handleSuccess(res,token,message,statusCode?.OK)
                    }
                    else
                    {
                        const message = userConstantMessages?.OTP_VERIFY_FAIL
                        handleFail(res,message,statusCode?.BAD_REQUEST)
                    }
                }
                
        } catch (error) {
            const message = error.message
            handleError(res,message,statusCode?.INTERNAL_SERVER_ERROR)
        }
}
export const signUp = async(req,res)=>{
    try {
            const userId = req.query.id
            const userObjectId = mongoose.Types.ObjectId(userId)
            const {name,email,gender,DOB,address} = req.body
            const images = req.filesreq.files.images;
            const findUser = await User.findOneAndUpdate(

            )
    } catch (error) {
        
    }
}