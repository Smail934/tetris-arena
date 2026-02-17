import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  clearLines,
  collides,
  emptyGrid,
  lockPiece,
  computeGhostPiece,
  findFullRows,
  type Grid,
  type Piece,
  COLS,
} from "../domain/grid";
import { randomTetromino, type TetrominoType } from "../domain/tetromino";

type Status = "playing" | "gameover";

function spawnPiece(type?: TetrominoType): Piece {
  return {
    type: type ?? randomTetromino(),
    x: Math.floor(COLS / 2),
    y: -1,
    rot: 0,
  };
}

export function useTetrisGame() {
  const [grid, setGrid] = useState<Grid>(() => emptyGrid());
  const [active, setActive] = useState<Piece>(() => spawnPiece());
  const [nextType, setNextType] = useState<TetrominoType>(() => randomTetromino());
  const [status, setStatus] = useState<Status>("playing");

  const [score, setScore] = useState(0);
  const [lines, setLines] = useState(0);
  const [level, setLevel] = useState(1);

  // Pour animation lignes
  const [clearingRows, setClearingRows] = useState<number[]>([]);
  const clearingRef = useRef(false);

  const startedAtRef = useRef<number>(Date.now());

  const dropIntervalMs = useMemo(() => {
    return Math.max(120, 800 - (level - 1) * 60);
  }, [level]);

  const reset = useCallback(() => {
    setGrid(emptyGrid());
    setActive(spawnPiece());
    setNextType(randomTetromino());
    setStatus("playing");
    setScore(0);
    setLines(0);
    setLevel(1);
    setClearingRows([]);
    clearingRef.current = false;
    startedAtRef.current = Date.now();
  }, []);

  const canAct = status === "playing" && !clearingRef.current;

  const tryMove = useCallback(
    (dx: number, dy: number) => {
      if (!canAct) return;

      setActive((p) => {
        const moved: Piece = { ...p, x: p.x + dx, y: p.y + dy };
        if (collides(grid, moved)) return p;
        return moved;
      });
    },
    [canAct, grid]
  );

  const tryRotate = useCallback(() => {
    if (!canAct) return;

    setActive((p) => {
      const rotated: Piece = { ...p, rot: ((p.rot + 1) % 4) as 0 | 1 | 2 | 3 };

      if (!collides(grid, rotated)) return rotated;

      const left: Piece = { ...rotated, x: rotated.x - 1 };
      if (!collides(grid, left)) return left;

      const right: Piece = { ...rotated, x: rotated.x + 1 };
      if (!collides(grid, right)) return right;

      return p;
    });
  }, [canAct, grid]);

  const afterClearAndSpawn = useCallback(
    (newGrid: Grid, clearedCount: number) => {
      // Score simple
      setScore((s) => s + 10 + clearedCount * 100);

      // Lines + level robust
      setLines((prevLines) => {
        const updatedLines = prevLines + clearedCount;
        setLevel(() => 1 + Math.floor(updatedLines / 10));
        return updatedLines;
      });

      // Spawn
      const newActive = spawnPiece(nextType);
      const newNext = randomTetromino();
      setNextType(newNext);

      if (collides(newGrid, newActive)) {
        setStatus("gameover");
        setActive(newActive);
        return;
      }

      setActive(newActive);
    },
    [nextType]
  );

  const lockAndMaybeClearAnimated = useCallback(
    (pieceToLock: Piece) => {
      const lockedGrid = lockPiece(grid, pieceToLock);
      const fullRows = findFullRows(lockedGrid);

      // Pas de lignes -> on applique direct
      if (fullRows.length === 0) {
        setGrid(lockedGrid);
        afterClearAndSpawn(lockedGrid, 0);
        return;
      }

      // Animation: on “freeze” brièvement sur la grille locked avec flash
      clearingRef.current = true;
      setGrid(lockedGrid);
      setClearingRows(fullRows);

      window.setTimeout(() => {
        const { grid: clearedGrid, cleared } = clearLines(lockedGrid);

        setClearingRows([]);
        setGrid(clearedGrid);

        afterClearAndSpawn(clearedGrid, cleared);

        clearingRef.current = false;
      }, 160);
    },
    [afterClearAndSpawn, grid]
  );

  const hardDrop = useCallback(() => {
    if (!canAct) return;

    let p = active;
    while (!collides(grid, { ...p, y: p.y + 1 })) {
      p = { ...p, y: p.y + 1 };
    }

    lockAndMaybeClearAnimated(p);
  }, [active, canAct, grid, lockAndMaybeClearAnimated]);

  const tick = useCallback(() => {
    if (!canAct) return;

    const down: Piece = { ...active, y: active.y + 1 };
    if (!collides(grid, down)) {
      setActive(down);
      return;
    }

    lockAndMaybeClearAnimated(active);
  }, [active, canAct, grid, lockAndMaybeClearAnimated]);

  useEffect(() => {
    const id = window.setInterval(() => tick(), dropIntervalMs);
    return () => window.clearInterval(id);
  }, [tick, dropIntervalMs]);

  // 👻 ghost piece calculée à partir de l’état courant
  const ghost = useMemo(() => {
    if (status !== "playing") return null;
    return computeGhostPiece(grid, active);
  }, [active, grid, status]);

  return {
    grid,
    active,
    ghost, // 👻
    nextType,
    status,
    score,
    lines,
    level,
    clearingRows, // ✨
    durationMs: () => Date.now() - startedAtRef.current,
    actions: {
      reset,
      left: () => tryMove(-1, 0),
      right: () => tryMove(1, 0),
      down: () => tryMove(0, 1),
      rotate: tryRotate,
      hardDrop,
    },
  };
}
