import { Request, Response } from "express";
import { CreateGameRequestSchema } from "./game.dto";
import { GameService } from "./game.service";

export class GameController {
  constructor(private readonly service: GameService) {}

  createGame = async (req: Request, res: Response) => {
    const dto = CreateGameRequestSchema.parse(req.body);
    const created = await this.service.createGame(dto);
    res.status(201).json(created);
  };

  getGames = async (req: Request, res: Response) => {
    const player = String(req.query.player ?? "");
    const limit = req.query.limit ? Number(req.query.limit) : 50;
    const games = await this.service.getGamesByPlayer(player, limit);
    res.json({ items: games });
  };
}
