import { Router } from 'express';
import verifyAuthToken from '../middileware/JwtVerify.js';
import { createJobProFile,createJobProfileFromAdmin,createCompanyProfile } from '../controllers/JobController.js';
const jobRouter = Router();
jobRouter.post("/user-job-profile",verifyAuthToken,createJobProFile)
jobRouter.post("/create-company-profile",verifyAuthToken,createCompanyProfile)
jobRouter.post("/job-profile-provider",verifyAuthToken,createJobProfileFromAdmin)
export default jobRouter;