import { Request, Response } from "express";
import { LeaderboardService } from "./leaderboard.service";

export class LeaderboardController {
  constructor(private readonly service: LeaderboardService) {}

  getLeaderboard = async (req: Request, res: Response) => {
    const limit = req.query.limit ? Number(req.query.limit) : 10;
    const items = await this.service.getLeaderboard(limit);
    res.json({ items });
  };
}
