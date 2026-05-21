import { Router, type IRouter } from "express";
import authRouter from "./auth-mock"; // Use mock auth for testing
import healthRouter from "./health";
import resourcesRouter from "./resources";
import newsRouter from "./news";
import researchRouter from "./research";
import trainingRouter from "./training";
import contactRouter from "./contact";
import statsRouter from "./stats";

const router: IRouter = Router();

router.use(authRouter);
router.use(healthRouter);
router.use(resourcesRouter);
router.use(newsRouter);
router.use(researchRouter);
router.use(trainingRouter);
router.use(contactRouter);
router.use(statsRouter);

export default router;
