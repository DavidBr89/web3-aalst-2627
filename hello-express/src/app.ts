// Express app

// const express = require("express");
import express from "express";
import eventRouter from "./features/events/event.routes.ts";

const app = express();

app.use("/api/events", eventRouter);

export default app;

// module.exports = app;
