import type { RequestHandler } from "express";

export const getAllEvents: RequestHandler = (req, res) => {
  // Service oproepen
  res.sendStatus(204);
};
