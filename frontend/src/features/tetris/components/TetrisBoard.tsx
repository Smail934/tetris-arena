import type { Grid, Piece } from "../domain/grid";
import { cellsOf, COLS, ROWS } from "../domain/grid";
import { TETROMINO_COLORS, type TetrominoType } from "../domain/tetromino";

const CELL = 24;

type Props = {
  grid: Grid;
  active: Piece;
  ghost?: Piece | null;
  clearingRows?: number[];
};

export function TetrisBoard({ grid, active, ghost = null, clearingRows = [] }: Props) {
  const activeMap = new Map<string, TetrominoType>();
  for (const c of cellsOf(active)) activeMap.set(`${c.x},${c.y}`, active.type);

  const ghostSet = new Set<string>();
  if (ghost) {
    for (const c of cellsOf(ghost)) ghostSet.add(`${c.x},${c.y}`);
  }

  const clearingSet = new Set(clearingRows);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${COLS}, ${CELL}px)`,
        gridTemplateRows: `repeat(${ROWS}, ${CELL}px)`,
        gap: 1,
        background: "#111",
        padding: 4,
        width: COLS * CELL + 8,
      }}
    >
      {grid.flatMap((row, y) =>
        row.map((cell, x) => {
          const key = `${x},${y}`;

          const activeType = activeMap.get(key) ?? null;
          const lockedType = cell; // TetrominoType | null
          const pieceType: TetrominoType | null = activeType ?? lockedType ?? null;

          const isGhost = !pieceType && ghostSet.has(key);
          const isFlashing = clearingSet.has(y) && lockedType !== null;

          const bg = pieceType ? TETROMINO_COLORS[pieceType] : "#1f2937";

          return (
            <div
              key={key}
              className={isFlashing ? "line-flash" : undefined}
              style={{
                width: CELL,
                height: CELL,
                borderRadius: 4,
                background: bg,
                border: isGhost ? `2px dashed ${TETROMINO_COLORS[active.type]}` : "1px solid transparent",
                boxSizing: "border-box",
                opacity: isGhost ? 0.55 : 1,
              }}
            />
          );
        })
      )}
    </div>
  );
}
