import { prisma } from "../../config/prisma";
import { CreateGameRequestDTO } from "./game.dto";

export class GameRepository {
  async create(data: CreateGameRequestDTO) {
    return prisma.game.create({ data });
  }

  async findByPlayer(playerName: string, limit = 50) {
    return prisma.game.findMany({
      where: { playerName },
      orderBy: { createdAt: "desc" },
      take: limit,
    });
  }
}
