// Express app

// const express = require("express");
import express from "express";
import cors from "cors";
import eventRouter from "./features/events/event.routes.ts";
import { loggerMiddleware } from "./shared/middlewares/logger.middleware.ts";

const app = express();

// App level middleware
// app.use(loggerMiddleware);

app.use(
  cors({
    origin: ["http://localhost:5173", "https:hogent.be"],
    credentials: true,
  }),
);

app.use("/api/events", eventRouter);

export default app;

// module.exports = app;
