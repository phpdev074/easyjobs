import { Router } from 'express';
import verifyAuthToken from '../middileware/JwtVerify.js';
import { createJobProFile,createJobProfileFromAdmin,createCompanyProfile,getJobListProfile } from '../controllers/JobController.js';
const jobRouter = Router();
jobRouter.post("/user-job-profile",verifyAuthToken,createJobProFile)
jobRouter.post("/create-company-profile/:id",createCompanyProfile)
jobRouter.post("/job-profile-provider",verifyAuthToken,createJobProfileFromAdmin)
jobRouter.get("/get-job-profiles",getJobListProfile)
export default jobRouter;