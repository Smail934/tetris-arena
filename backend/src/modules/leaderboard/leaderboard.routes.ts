import { Router } from "express";
import { LeaderboardRepository } from "./leaderboard.repository";
import { LeaderboardService } from "./leaderboard.service";
import { LeaderboardController } from "./leaderboard.controller";

const repo = new LeaderboardRepository();
const service = new LeaderboardService(repo);
const controller = new LeaderboardController(service);

export const leaderboardRoutes = Router();

leaderboardRoutes.get("/", controller.getLeaderboard);
