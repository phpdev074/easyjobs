import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import User from "../schema/userSchema.js";
import { generateOTP } from "../utils/generateOtp.js";
import userConstantMessages from "../constants/usersConstantMessage.js";
import statusCode from "../constants/statusCode.js";
import upload from "../utils/fileUploads.js";
import {
  handleSuccess,
  handleFail,
  handleError,
} from "../responseHandler/response.js";
export const loginUser = async (req, res) => {
  try {
    const { mobileNumber, deviceId, deviceToken } = req.body;
    if (!mobileNumber || !deviceId || !deviceToken) {
      return res.status(statusCode.BAD_REQUEST).json({
        message: "Mobile number, device ID, and device token are required.",
      });
    }
    const otp = generateOTP();
    const findexistingUser = await User.findOne({ mobileNumber });
    if (findexistingUser) {
      const message = userConstantMessages?.MOBILE_NUMBER_ALREADY_EXIST;
      handleFail(res, message, statusCode?.BAD_REQUEST);
    } else {
      const createUser = await User.create({
        mobileNumber,
        deviceToken,
        deviceId,
        otp,
      });
      if (createUser) {
        const message = userConstantMessages?.OTP_SENT;
        handleSuccess(res, createUser, message, statusCode.OK);
      } else {
        const message = userConstantMessages?.OTP_SENT_FAIL;
        handleFail(res, message, statusCode.BAD_REQUEST);
      }
    }
  } catch (error) {
    const message = error.message;
    handleError(res, message, statusCode.INTERNAL_SERVER_ERROR);
  }
};

export const verifyOtp = async (req, res) => {
  try {
    const userId = req.query.id;
    console.log(userId)
    const { otp } = req.body;
    const userObjectId = new mongoose.Types.ObjectId(userId);
    const findUserId = await User.findOne({ _id: userObjectId });
    console.log(findUserId);
    if (findUserId) {
      if (findUserId?.otp === otp) {
        const message = userConstantMessages?.OTP_VERIFY_SUCCESSFULLY;
        const token = jwt.sign(
          {
            userId: findUserId._id,
            userMobileNumber: findUserId?.mobileNumber,
          },
          process.env.SECRET_KEY,
          { expiresIn: "24h" }
        );
        handleSuccess(res, {token:token}, message, statusCode?.OK);
      } else {
        const message = userConstantMessages?.YOU_HAVE_ENTER_WRONG_OTP;
        handleFail(res, message, statusCode?.BAD_REQUEST);
      }
    } else {
      const message = userConstantMessages?.OTP_VERIFY_FAIL;
      handleFail(res, message, statusCode?.BAD_REQUEST);
    }
  } catch (error) {
    const message = error.message;
    handleError(res, message, statusCode?.INTERNAL_SERVER_ERROR);
  }
};
export const signUp = async (req, res) => {
  try {
    const userId = req.params.id;
    const userObjectId = new mongoose.Types.ObjectId(userId);
    const { name, email, gender, DOB, address, image,alterNateNumber } = req.body;
    const findUser = await User.findOneAndUpdate(
      { _id: userObjectId },
      { name, email, DOB, gender, address, image,alterNateNumber }
    );
    console.log("=========>>>>>findUser",findUser)
    if (findUser) {
      const token = jwt.sign(
        {
          userId: findUser._id,
          userMobileNumber: findUser?.mobileNumber,
        },
        process.env.SECRET_KEY,
        { expiresIn: "24h" }
      );
      const message = userConstantMessages?.USER_REGISTERED;
      handleSuccess(res, {findUser,token}, message, statusCode?.OK);
    } else {
      const message = userConstantMessages?.USER_NOT_FOUND;
      handleFail(res, message, statusCode?.BAD_REQUEST);
    }
  } catch (error) {
    const message = error.message;
    handleError(res, message, statusCode?.INTERNAL_SERVER_ERROR);
  }
};

export const uploadImage = async (req, res) => {
  const { filename, path } = req.file;
  return res.status(201).json({
    status: statusCode?.OK,
    message: "image upload successfully",
    filename: filename,
  });
};