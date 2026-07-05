import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import cookieParser from "cookie-parser";
import morgan from "morgan";

import { env } from "./config/env.js";
import { authRoutes, healthRoutes } from "./modules/index.js";
import { notFoudMiddleware } from "./middlewares/notFound.middleware.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";

const app: express.Application = express();

/* ------------------------------------------ */
/* Global Middlewares */
/* ------------------------------------------ */

app.use(helmet());
app.use(cors());
app.use(compression());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

app.use(morgan("dev"));

/* ------------------------------------------ */
/* Routes */
/* ------------------------------------------ */

app.use(`/api/${env.API_VERSION}`, healthRoutes);
app.use(`/api/${env.API_VERSION}/auth`, authRoutes);

/* ------------------------------------------ */
/* 404 */
/* ------------------------------------------ */

app.use(notFoudMiddleware);

/* ------------------------------------------ */
/* Global Error Handler */
/* ------------------------------------------ */

app.use(errorMiddleware);

export default app;
