import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import { loginUser, verifyOtp, signUp ,uploadImage,getUserProfile} from "../controllers/AuthenticationController.js";
import verifyAuthToken from '../middileware/JwtVerify.js';
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads'); 
    },
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${file.originalname}`); 
    },
});
const upload = multer({ storage });

const userRouter = Router();

userRouter.post("/", loginUser);
userRouter.post("/verify-otp", verifyOtp);
userRouter.post('/upload',  upload.single('image'), uploadImage);
userRouter.post("/signUp/:id",signUp)
userRouter.get("/get-user-profile",verifyAuthToken,getUserProfile)

export default userRouter;
