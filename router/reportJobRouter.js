import { Router } from 'express';
import verifyAuthToken from '../middileware/JwtVerify.js';
import { createReport } from '../controllers/ReportController.js';
const reportJobRouter = Router();
reportJobRouter.post("/report-job",verifyAuthToken,createReport)
export default reportJobRouter;