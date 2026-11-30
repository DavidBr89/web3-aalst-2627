import { Router } from "express";
import { getAllEvents } from "./event.controller.ts";

const router = Router();

router.get("/", getAllEvents);

export default router;
