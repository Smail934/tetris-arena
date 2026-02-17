import { prisma } from "../../config/prisma";

export class LeaderboardRepository {
  async getTop(limit = 10) {
    return prisma.game.groupBy({
      by: ["playerName"],
      _max: { score: true, createdAt: true },
      orderBy: { _max: { score: "desc" } },
      take: limit,
    });
  }
}
