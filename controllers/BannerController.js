import Banner from "../schema/bannerSchema.js";
import {
  handleSuccess,
  handleError,
} from "../responseHandler/response.js";
import statusCode from "../constants/statusCode.js";

export const addBanner = async(req,res)=>{
    try {
            const {image,title} = req.body
            const createBanner = await Banner.create({image,title})
            if(createBanner) 
                {
                    handleSuccess(res,createBanner,"Banner Created SuccessFully",statusCode?.OK)
                }
            else
            {
                handleError(res,"Banner Created Failed",statusCode?.OK)
            }
    } catch (error) {
        handleError(res,error.message,statusCode?.INTERNAL_SERVER_ERROR)
    }
}