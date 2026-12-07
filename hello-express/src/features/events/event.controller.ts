import type { RequestHandler } from "express";
import { getAllEventsService } from "./event.service.ts";

export const getAllEvents: RequestHandler = async (req, res) => {
  try {
    const events = await getAllEventsService();

    return res.json(events);
  } catch (error) {
    return res.status(500).json({ err: "Er is iets fout gegaan" });
  }
};
