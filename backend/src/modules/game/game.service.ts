import { HttpError } from "../../shared/errors/httpError";
import { CreateGameRequestDTO, GameResponseDTO } from "./game.dto";
import { GameRepository } from "./game.repository";
import type { Game } from "@prisma/client";


export class GameService {
  constructor(private readonly repo: GameRepository) {}

  async createGame(dto: CreateGameRequestDTO): Promise<GameResponseDTO> {
    if (dto.score === 0 && dto.lines > 0) {
      throw new HttpError(400, "Invalid game result: lines > 0 but score = 0");
    }

    const game = await this.repo.create(dto);

    return {
      id: game.id,
      playerName: game.playerName,
      score: game.score,
      lines: game.lines,
      level: game.level,
      durationMs: game.durationMs,
      createdAt: game.createdAt.toISOString(),
    };
  }

  async getGamesByPlayer(playerName: string, limit = 50): Promise<GameResponseDTO[]> {
    if (!playerName || playerName.trim().length === 0) {
      throw new HttpError(400, "player query param is required");
    }

    const games = await this.repo.findByPlayer(playerName, limit);

    return games.map((g:Game) => ({
      id: g.id,
      playerName: g.playerName,
      score: g.score,
      lines: g.lines,
      level: g.level,
      durationMs: g.durationMs,
      createdAt: g.createdAt.toISOString(),
    }));
  }
}
