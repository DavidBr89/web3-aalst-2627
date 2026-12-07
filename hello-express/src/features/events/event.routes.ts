import { Router } from "express";
import { getAllEvents } from "./event.controller.ts";
import { loggerMiddleware } from "../../shared/middlewares/logger.middleware.ts";

const router = Router();

// router.use(loggerMiddleware);

router.get("/", getAllEvents);

export default router;
