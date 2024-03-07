import { Router } from 'express';
import multer from 'multer';
import { loginUser, verifyOtp, signUp } from "../controllers/AuthenticationController.js";
import verifyAuthToken from '../middileware/JwtVerify.js';
const upload = multer({ dest: 'uploads/' });
const userRouter = Router();

userRouter.post("/", loginUser);
userRouter.post("/verify-otp", verifyOtp);
userRouter.post('/upload', upload.single('image'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' });
    }
        const { filename, path } = req.file;
    res.status(200).json({ filename, path });
});
userRouter.post("/signUp",verifyAuthToken,signUp)

export default userRouter;
