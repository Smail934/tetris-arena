import { useEffect, useState } from "react";
import { Nav } from "../shared/Nav";
import { TetrisBoard } from "../features/tetris/components/TetrisBoard";
import { useTetrisGame } from "../features/tetris/hooks/useTetrisGame";
import { createGame } from "../features/api/gameApi";
import { NextPiece } from "../features/tetris/components/NextPiece";

export function PlayPage() {
  const [playerName, setPlayerName] = useState("Smail");
  const [apiStatus, setApiStatus] = useState("");

  const game = useTetrisGame();

  // Gestion des contrôles clavier (inchangée)
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      // Empêcher le scroll par défaut avec les flèches
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) {
        e.preventDefault();
      }

      if (game.status === "gameover") return;

      if (e.key === "ArrowLeft") game.actions.left();
      else if (e.key === "ArrowRight") game.actions.right();
      else if (e.key === "ArrowDown") game.actions.down();
      else if (e.key === "ArrowUp") game.actions.rotate();
      else if (e.key === " ") game.actions.hardDrop();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [game.actions, game.status]);

  async function saveGame() {
    setApiStatus("Sauvegarde...");
    try {
      const res = await createGame({
        playerName,
        score: game.score,
        lines: game.lines,
        level: game.level,
        durationMs: game.durationMs(), // Attention: vérifie si c'est une fonction ou une valeur dans ton hook
      });
      setApiStatus(`✅ Sauvegardé ! (id: ${res.id})`);
    } catch (e: any) {
      setApiStatus(`❌ Erreur: ${e.message}`);
    }
  }

  return (
    <div style={styles.page}>
      <Nav />

      <div style={styles.mainContainer}>
        {/* TITRE */}
        <div style={styles.header}>
          <h1 style={styles.title}>TETRIS <span style={{color: '#6366f1'}}>REACT</span></h1>
        </div>

        <div style={styles.gameLayout}>
          
          {/* ZONE DE JEU (GAUCHE) */}
          <div style={styles.boardContainer}>
            <div style={styles.boardWrapper}>
              <TetrisBoard
                grid={game.grid}
                active={game.active}
                ghost={game.ghost}
                clearingRows={game.clearingRows}
                />

              
              {/* Overlay GAME OVER */}
              {game.status === "gameover" && (
                <div style={styles.gameOverOverlay}>
                  <h2 style={styles.gameOverTitle}>GAME OVER</h2>
                  <div style={styles.finalScore}>Score: {game.score}</div>
                  
                  <div style={styles.saveSection}>
                    <input 
                      style={styles.inputName}
                      value={playerName} 
                      onChange={(e) => setPlayerName(e.target.value)}
                      placeholder="Votre Pseudo"
                    />
                    <button onClick={saveGame} style={styles.saveButton}>
                      💾 Enregistrer le score
                    </button>
                    {apiStatus && <div style={styles.statusMsg}>{apiStatus}</div>}
                  </div>

                  <button onClick={game.actions.reset} style={styles.restartButtonOverlay}>
                    🔄 Rejouer
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* SIDEBAR (DROITE) */}
          <div style={styles.sidebar}>
            
            {/* Pseudo (si pas game over) */}
            {game.status !== "gameover" && (
               <div style={styles.panel}>
                 <label style={styles.label}>Joueur</label>
                 <input 
                    style={styles.sidebarInput} 
                    value={playerName} 
                    onChange={(e) => setPlayerName(e.target.value)} 
                  />
               </div>
            )}

            {/* Stats Cards */}
            <div style={styles.statsGrid}>
                <NextPiece type={game.nextType} />

              <div style={styles.statCard}>
                <span style={styles.statLabel}>SCORE</span>
                <span style={styles.statValue}>{game.score}</span>
              </div>
              <div style={styles.statCard}>
                <span style={styles.statLabel}>LIGNES</span>
                <span style={styles.statValue}>{game.lines}</span>
              </div>
              <div style={styles.statCard}>
                <span style={styles.statLabel}>NIVEAU</span>
                <span style={styles.statValue}>{game.level}</span>
              </div>
            </div>

            {/* Boutons d'action */}
            <div style={styles.controlsArea}>
              <button 
                onClick={game.actions.reset} 
                style={game.status === 'playing' ? styles.resetButton : styles.startButton}
              >
                {game.status === 'playing' ? "Recommencer" : "Nouvelle Partie"}
              </button>
            </div>

            {/* Instructions Clavier */}
            <div style={styles.instructions}>
              <div style={styles.keyRow}>
                <span style={styles.keyCap}>←</span>
                <span style={styles.keyCap}>↓</span>
                <span style={styles.keyCap}>→</span>
                <span style={styles.keyLabel}>Déplacer</span>
              </div>
              <div style={styles.keyRow}>
                <span style={styles.keyCap}>↑</span>
                <span style={styles.keyLabel}>Rotation</span>
              </div>
              <div style={styles.keyRow}>
                <span style={{...styles.keyCap, width: '60px'}}>Espace</span>
                <span style={styles.keyLabel}>Drop</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

// --- STYLE OBJECT ---
const styles: { [key: string]: React.CSSProperties } = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#111827", // Fond sombre (Dark slate)
    color: "#f3f4f6",
    fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    display: "flex",
    flexDirection: "column",
  },
  mainContainer: {
    maxWidth: "900px",
    width: "100%",
    margin: "0 auto",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  header: {
    marginBottom: "20px",
    textAlign: "center",
  },
  title: {
    fontSize: "3rem",
    fontWeight: "900",
    letterSpacing: "4px",
    margin: 0,
    textShadow: "0 0 10px rgba(99, 102, 241, 0.5)", // Glow effect
  },
  gameLayout: {
    display: "flex",
    flexWrap: "wrap",
    gap: "40px",
    justifyContent: "center",
    alignItems: "flex-start",
    width: "100%",
  },
  // --- BOARD AREA ---
  boardContainer: {
    position: "relative",
  },
  boardWrapper: {
    border: "4px solid #374151",
    borderRadius: "8px",
    padding: "4px",
    backgroundColor: "#000",
    boxShadow: "0 0 20px rgba(0,0,0,0.5)",
    position: "relative", // Pour l'overlay absolute
  },
  // --- OVERLAY GAME OVER ---
  gameOverOverlay: {
    position: "absolute",
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: "rgba(17, 24, 39, 0.95)", // Fond presque opaque
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
    borderRadius: "4px",
    padding: "20px",
  },
  gameOverTitle: {
    fontSize: "2rem",
    color: "#ef4444", // Rouge
    fontWeight: "bold",
    margin: "0 0 10px 0",
    textTransform: "uppercase",
  },
  finalScore: {
    fontSize: "1.5rem",
    color: "white",
    marginBottom: "20px",
  },
  saveSection: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    width: "100%",
    marginBottom: "20px",
  },
  inputName: {
    padding: "10px",
    borderRadius: "4px",
    border: "1px solid #4b5563",
    backgroundColor: "#1f2937",
    color: "white",
    textAlign: "center",
  },
  saveButton: {
    padding: "10px",
    backgroundColor: "#10b981", // Vert
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  statusMsg: {
    fontSize: "0.9rem",
    textAlign: "center",
    marginTop: "5px",
  },
  restartButtonOverlay: {
    padding: "10px 20px",
    backgroundColor: "transparent",
    border: "2px solid #6366f1",
    color: "#6366f1",
    borderRadius: "4px",
    cursor: "pointer",
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  // --- SIDEBAR ---
  sidebar: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    minWidth: "250px",
  },
  panel: {
    display: "flex",
    flexDirection: "column",
    gap: "5px",
  },
  label: {
    fontSize: "0.8rem",
    color: "#9ca3af",
    textTransform: "uppercase",
    letterSpacing: "1px",
    fontWeight: "bold",
  },
  sidebarInput: {
    padding: "10px",
    backgroundColor: "#1f2937",
    border: "1px solid #374151",
    borderRadius: "6px",
    color: "white",
    fontSize: "1rem",
  },
  // Stats Grid (Score, Lignes, Niveau)
  statsGrid: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    backgroundColor: "#1f2937",
    padding: "15px",
    borderRadius: "8px",
    border: "1px solid #374151",
  },
  statCard: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottom: "1px solid #374151",
    paddingBottom: "8px",
    marginBottom: "4px",
  },
  statLabel: {
    color: "#9ca3af",
    fontSize: "0.85rem",
    fontWeight: "600",
  },
  statValue: {
    fontSize: "1.2rem",
    fontFamily: "'Courier New', Courier, monospace", // Police style digital
    fontWeight: "bold",
    color: "#6366f1", // Indigo néon
  },
  // Controls
  controlsArea: {
    display: "flex",
    flexDirection: "column",
  },
  startButton: {
    padding: "15px",
    backgroundColor: "#4f46e5",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "1.1rem",
    fontWeight: "bold",
    cursor: "pointer",
    boxShadow: "0 4px 0 #3730a3", // Effet 3D bouton pressé
    transition: "transform 0.1s",
  },
  resetButton: {
    padding: "12px",
    backgroundColor: "#374151",
    color: "#e5e7eb",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
  },
  // Instructions
  instructions: {
    marginTop: "10px",
    padding: "15px",
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: "8px",
    fontSize: "0.85rem",
  },
  keyRow: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginBottom: "8px",
  },
  keyCap: {
    display: "inline-flex",
    justifyContent: "center",
    alignItems: "center",
    width: "24px",
    height: "24px",
    backgroundColor: "#e5e7eb",
    color: "#111827",
    borderRadius: "4px",
    fontSize: "12px",
    fontWeight: "bold",
    boxShadow: "0 2px 0 #9ca3af",
  },
  keyLabel: {
    color: "#d1d5db",
    fontSize: "0.8rem",
  },
};