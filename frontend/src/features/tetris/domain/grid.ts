import type { Point, TetrominoType } from "./tetromino";
import { SHAPES } from "./tetromino";

export const COLS = 10;
export const ROWS = 20;

export type Cell = TetrominoType | null;
export type Grid = Cell[][];

export function emptyGrid(): Grid {
  return Array.from({ length: ROWS }, () => Array.from({ length: COLS }, () => null));
}

export type Piece = {
  type: TetrominoType;
  x: number;
  y: number;
  rot: 0 | 1 | 2 | 3;
};

export function cellsOf(piece: Piece): Point[] {
  return SHAPES[piece.type][piece.rot].map((p) => ({ x: piece.x + p.x, y: piece.y + p.y }));
}

export function isInside(x: number, y: number) {
  return x >= 0 && x < COLS && y >= 0 && y < ROWS;
}

export function collides(grid: Grid, piece: Piece): boolean {
  for (const c of cellsOf(piece)) {
    if (c.x < 0 || c.x >= COLS || c.y >= ROWS) return true;
    if (c.y >= 0 && grid[c.y][c.x] !== null) return true;
  }
  return false;
}

export function lockPiece(grid: Grid, piece: Piece): Grid {
  const next = grid.map((row) => row.slice());
  for (const c of cellsOf(piece)) {
    if (c.y >= 0 && c.y < ROWS && c.x >= 0 && c.x < COLS) next[c.y][c.x] = piece.type;
  }
  return next;
}

export function clearLines(grid: Grid): { grid: Grid; cleared: number } {
  const kept = grid.filter((row) => row.some((cell) => cell === null));
  const cleared = ROWS - kept.length;
  const newRows = Array.from({ length: cleared }, () => Array.from({ length: COLS }, () => null));
  return { grid: [...newRows, ...kept], cleared };
}
export function computeGhostPiece(grid: Grid, piece: Piece): Piece {
  let ghost: Piece = { ...piece };

  while (!collides(grid, { ...ghost, y: ghost.y + 1 })) {
    ghost = { ...ghost, y: ghost.y + 1 };
  }

  return ghost;
}

export function findFullRows(grid: Grid): number[] {
  const rows: number[] = [];
  for (let y = 0; y < ROWS; y++) {
    if (grid[y].every((c) => c !== null)) rows.push(y);
  }
  return rows;
}
