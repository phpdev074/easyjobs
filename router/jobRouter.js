import { Router } from 'express';
import verifyAuthToken from '../middileware/JwtVerify.js';
import { createJobProFile,createJobProfileFromAdmin,deleteJobProfile,createCompanyProfile,getJobListProfile,getListOfJobsOfJobProvider,editJobProfileFromAdmin,createContactUs,deleteProfile } from '../controllers/JobController.js';
const jobRouter = Router();
jobRouter.post("/user-job-profile",verifyAuthToken,createJobProFile)
jobRouter.post("/create-company-profile/:id",createCompanyProfile)
jobRouter.post("/job-profile-provider",verifyAuthToken,createJobProfileFromAdmin)
jobRouter.get("/get-job-profiles",getJobListProfile)
jobRouter.get("/get-list-of-jobs-of-job-providers",verifyAuthToken,getListOfJobsOfJobProvider)
jobRouter.put("/edit-job-profile",verifyAuthToken,editJobProfileFromAdmin)
jobRouter.delete("/delete-job-profile",verifyAuthToken,deleteJobProfile)
jobRouter.post("/create-contactUs",verifyAuthToken,createContactUs)
jobRouter.delete("/delete-user-profile",verifyAuthToken,deleteProfile)

export default jobRouter;