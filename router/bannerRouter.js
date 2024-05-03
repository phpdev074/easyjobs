import { Router } from "express";
import verifyAuthToken from "../middileware/JwtVerify.js";
import { addBanner } from "../controllers/BannerController.js";
const bannerRouter =  Router();
bannerRouter.post("/",verifyAuthToken,addBanner);
export default bannerRouter;