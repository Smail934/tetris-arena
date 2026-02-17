import type { TetrominoType } from "../domain/tetromino";
import { SHAPES, TETROMINO_COLORS } from "../domain/tetromino";

export function NextPiece({ type }: { type: TetrominoType }) {
  const shape = SHAPES[type][0]; // rotation 0

  // Normalisation pour que la pièce tienne dans une mini grille 4x4
  const minX = Math.min(...shape.map((p) => p.x));
  const minY = Math.min(...shape.map((p) => p.y));
  const cells = shape.map((p) => ({ x: p.x - minX, y: p.y - minY }));

  const size = 18;
  const gridSize = 4;
  const set = new Set(cells.map((c) => `${c.x},${c.y}`));

  return (
    <div style={{ padding: 15, borderRadius: 8, border: "1px solid #374151", background: "#1f2937" }}>
      <div style={{ marginBottom: 10, fontWeight: 800, letterSpacing: 1, color: "#9ca3af" }}>
        NEXT
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${gridSize}, ${size}px)`,
          gridTemplateRows: `repeat(${gridSize}, ${size}px)`,
          gap: 2,
          background: "#111827",
          padding: 8,
          borderRadius: 8,
          width: gridSize * size + 16,
        }}
      >
        {Array.from({ length: gridSize * gridSize }).map((_, i) => {
          const x = i % gridSize;
          const y = Math.floor(i / gridSize);
          const filled = set.has(`${x},${y}`);

          return (
            <div
              key={i}
              style={{
                width: size,
                height: size,
                borderRadius: 4,
                background: filled ? TETROMINO_COLORS[type] : "#1f2937",
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
