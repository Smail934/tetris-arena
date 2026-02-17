import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import { errorHandler } from "./shared/middlewares/errorHandler";
import { gameRoutes } from "./modules/game/game.routes";
import { leaderboardRoutes } from "./modules/leaderboard/leaderboard.routes";
import { zodErrorHandler } from "./shared/middlewares/zodErrorHandler";


export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(cors({ origin: true }));
  app.use(express.json({ limit: "1mb" }));
  app.use(morgan("dev"));

  app.get("/health", (_req, res) => res.json({ status: "ok" }));

  app.use("/api/games", gameRoutes);
  app.use("/api/leaderboard", leaderboardRoutes);

  app.use(zodErrorHandler);
  app.use(errorHandler);

  return app;
}
