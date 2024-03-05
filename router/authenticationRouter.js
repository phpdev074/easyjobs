import { Router } from 'express';
import { loginUser,verifyOtp } from "../controllers/AuthenticationController.js";
const userRouter = Router();
userRouter.post("/",loginUser)
userRouter.post("/verify-otp",verifyOtp)
export default userRouter;