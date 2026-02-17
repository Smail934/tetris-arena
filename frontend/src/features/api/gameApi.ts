import { http } from "./httpClient";

export type CreateGameRequestDTO = {
  playerName: string;
  score: number;
  lines: number;
  level: number;
  durationMs: number;
};

export type GameResponseDTO = CreateGameRequestDTO & {
  id: string;
  createdAt: string;
};

export async function createGame(body: CreateGameRequestDTO) {
  return http<GameResponseDTO>("/api/games", {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export async function getGamesByPlayer(playerName: string, limit = 50) {
  const params = new URLSearchParams({ player: playerName, limit: String(limit) });
  return http<{ items: GameResponseDTO[] }>(`/api/games?${params.toString()}`);
}

export type LeaderboardEntryDTO = {
  playerName: string;
  bestScore: number;
  lastPlayedAt: string;
};

export async function getLeaderboard(limit = 10) {
  const params = new URLSearchParams({ limit: String(limit) });
  return http<{ items: LeaderboardEntryDTO[] }>(`/api/leaderboard?${params.toString()}`);
}
