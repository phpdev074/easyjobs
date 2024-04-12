import mongoose from "mongoose";
import {
  handleSuccess,
  handleFail,
  handleError,
} from "../responseHandler/response.js";
import statusCode from "../constants/statusCode.js";
import ReportedJob from "../schema/reportJobsSchema.js";
import JobProfile from "../schema/jobProfileSchema.js";
export const createReport = async (req, res) => {
  try {
    const userId = req.userId;
    const jobId = req.query.jobId;
    if (!jobId) {
      handleError(res, "JOb Id is required", statusCode?.BAD_REQUEST);
    } else {
      const userObjectId = new mongoose.Types.ObjectId(userId);
      const jobObjectId = new mongoose.Types.ObjectId(jobId);
      const existJob = await JobProfile.findOne({ _id: jobObjectId });
      if (!existJob) {
        handleError(res, "This Job is not exist", statusCode?.BAD_REQUEST);
      } else {
        const { title, reportReason } = req.body;
        const createReportJob = await ReportedJob.create({
          userId: userObjectId,
          reportedJob: jobObjectId,
          title,
          reportReason,
        });
        if (createReportJob) {
          handleSuccess(
            res,
            createReportJob,
            "Job reported successfully",
            statusCode?.OK
          );
        } else {
          handleError(res, "Job Reported fail", statusCode?.BAD_REQUEST);
        }
      }
    }
  } catch (error) {
    handleFail(res,error.message,statusCode?.INTERNAL_SERVER_ERROR)
  }
};
