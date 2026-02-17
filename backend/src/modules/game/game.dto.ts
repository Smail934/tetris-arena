import { z } from "zod";

export const CreateGameRequestSchema = z.object({
  playerName: z.string().min(1).max(30),
  score: z.number().int().nonnegative(),
  lines: z.number().int().nonnegative(),
  level: z.number().int().nonnegative(),
  durationMs: z.number().int().positive(),
});

export type CreateGameRequestDTO = z.infer<typeof CreateGameRequestSchema>;

export type GameResponseDTO = {
  id: string;
  playerName: string;
  score: number;
  lines: number;
  level: number;
  durationMs: number;
  createdAt: string;
};
