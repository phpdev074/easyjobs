import { Router } from "express";
import { addBanner,getBanner } from "../controllers/BannerController.js";
const bannerRouter =  Router();
bannerRouter.post("/",addBanner);
bannerRouter.post("/get-banner",getBanner);
export default bannerRouter;