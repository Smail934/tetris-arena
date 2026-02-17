import { Router } from "express";
import { GameRepository } from "./game.repository";
import { GameService } from "./game.service";
import { GameController } from "./game.controller";

const repo = new GameRepository();
const service = new GameService(repo);
const controller = new GameController(service);

export const gameRoutes = Router();

gameRoutes.post("/", controller.createGame);
gameRoutes.get("/", controller.getGames);
