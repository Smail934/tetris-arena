import { LeaderboardEntryDTO } from "./leaderboard.dto";
import { LeaderboardRepository } from "./leaderboard.repository";

export class LeaderboardService {
  constructor(private readonly repo: LeaderboardRepository) {}

  async getLeaderboard(limit = 10): Promise<LeaderboardEntryDTO[]> {
    const rows = await this.repo.getTop(limit);

    return rows.map((r) => ({
      playerName: r.playerName,
      bestScore: r._max.score ?? 0,
      lastPlayedAt: (r._max.createdAt ?? new Date(0)).toISOString(),
    }));
  }
}
