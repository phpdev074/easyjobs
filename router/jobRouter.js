import { Router } from 'express';
import verifyAuthToken from '../middileware/JwtVerify.js';
import { createJobProFile } from '../controllers/JobController.js';
const jobRouter = Router();
jobRouter.post("/user-job-profile",verifyAuthToken,createJobProFile)
export default jobRouter;