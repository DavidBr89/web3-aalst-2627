import type { RequestHandler } from "express";

export const loggerMiddleware: RequestHandler = (_req, _res, next) => {
  console.log("Hallo vanuit middleware");

  //   res.json({ msg: "Niet ingelogd" });
  next();
};
