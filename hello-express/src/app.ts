// Express app

// const express = require("express");
import express from "express";
import cors from "cors";
import eventRouter from "./features/events/event.routes.ts";
import authRouter from "./features/auth/auth.routes.ts";
import registrationRouter from "./features/registrations/registration.routes.ts";
import cookieParser from "cookie-parser";

const app = express();

// App level middleware
// app.use(loggerMiddleware);

app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: ["http://localhost:5173"],
    credentials: true,
  }),
);

app.use("/auth", authRouter);
app.use("/api/events", eventRouter);
app.use("/api/registrations", registrationRouter);

export default app;

// module.exports = app;
