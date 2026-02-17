import { useState } from "react";
import { Nav } from "../shared/Nav";
import { getGamesByPlayer } from "../features/api/gameApi";
import type { GameResponseDTO } from "../features/api/gameApi";

export function GamesHistoryPage() {
  const [player, setPlayer] = useState("Smail");
  const [items, setItems] = useState<GameResponseDTO[]>([]);
  const [error, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [hasSearched, setHasSearched] = useState<boolean>(false); // Pour savoir si on a déjà fait une recherche

  async function onSearch() {
    if (!player.trim()) return;
    
    setIsLoading(true);
    setError("");
    setHasSearched(true);
    setItems([]); // On vide la liste pendant le chargement pour éviter la confusion

    try {
      const res = await getGamesByPlayer(player, 20);
      setItems(res.items);
    } catch (e: any) {
      setError(e.message ?? "Erreur lors de la récupération de l'historique");
    } finally {
      setIsLoading(false);
    }
  }

  // Permet de valider avec la touche "Entrée"
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onSearch();
    }
  };

  return (
    <div style={styles.page}>
      <Nav />
      
      <div style={styles.container}>
        <div style={styles.card}>
          <div style={styles.header}>
            <h1 style={styles.title}>📜 Historique des parties</h1>
            <p style={styles.subtitle}>Consultez les 20 dernières parties d'un joueur.</p>
          </div>

          {/* Barre de recherche */}
          <div style={styles.searchContainer}>
            <input 
              style={styles.searchInput} 
              value={player} 
              onChange={(e) => setPlayer(e.target.value)} 
              onKeyDown={handleKeyDown}
              placeholder="Nom du joueur..."
            />
            <button 
              onClick={onSearch} 
              style={styles.searchButton}
              disabled={isLoading}
              onMouseOver={(e) => !isLoading && (e.currentTarget.style.backgroundColor = '#4338ca')}
              onMouseOut={(e) => !isLoading && (e.currentTarget.style.backgroundColor = '#4f46e5')}
            >
              {isLoading ? "Recherche..." : "Rechercher"}
            </button>
          </div>

          {/* Gestion des erreurs */}
          {error && (
            <div style={styles.errorBox}>
              ⚠️ {error}
            </div>
          )}

          {/* Contenu principal */}
          <div style={styles.contentArea}>
            {isLoading ? (
              <div style={styles.loadingState}>Chargement des données...</div>
            ) : items.length > 0 ? (
              <div style={styles.tableWrapper}>
                <table style={styles.table}>
                  <thead>
                    <tr style={styles.theadRow}>
                      <th style={styles.th}>Date</th>
                      <th style={{...styles.th, textAlign: "right"}}>Score</th>
                      <th style={{...styles.th, textAlign: "right"}}>Lignes</th>
                      <th style={{...styles.th, textAlign: "right"}}>Niveau</th>
                      <th style={{...styles.th, textAlign: "right"}}>Durée</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((g) => (
                      <tr key={g.id} style={styles.tr}>
                        <td style={styles.td}>
                          {new Date(g.createdAt).toLocaleDateString("fr-FR", {
                            day: "2-digit", month: "2-digit", year: "numeric",
                            hour: "2-digit", minute: "2-digit"
                          })}
                        </td>
                        <td style={{...styles.td, textAlign: "right", fontWeight: "bold", color: "#4f46e5"}}>
                          {g.score.toLocaleString()}
                        </td>
                        <td style={{...styles.td, textAlign: "right"}}>{g.lines}</td>
                        <td style={{...styles.td, textAlign: "right"}}>
                          <span style={styles.badge}>{g.level}</span>
                        </td>
                        <td style={{...styles.td, textAlign: "right", color: "#6b7280"}}>
                          {Math.round(g.durationMs / 1000)} s
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : hasSearched ? (
              <div style={styles.emptyState}>Aucune partie trouvée pour "{player}".</div>
            ) : (
              <div style={styles.emptyState}>Entrez un pseudo et lancez la recherche.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// STYLES
const styles: { [key: string]: React.CSSProperties } = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f3f4f6",
    fontFamily: "system-ui, -apple-system, sans-serif",
  },
  container: {
    maxWidth: "900px",
    margin: "0 auto",
    padding: "2rem",
    width: "100%",
    boxSizing: "border-box",
  },
  card: {
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
    padding: "2rem",
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem",
  },
  header: {
    textAlign: "center",
    marginBottom: "0.5rem",
  },
  title: {
    fontSize: "2rem",
    fontWeight: "800",
    color: "#111827",
    margin: "0 0 0.5rem 0",
  },
  subtitle: {
    color: "#6b7280",
    margin: 0,
  },
  searchContainer: {
    display: "flex",
    gap: "0.5rem",
    marginBottom: "1rem",
  },
  searchInput: {
    flex: 1,
    padding: "0.75rem 1rem",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    fontSize: "1rem",
    outline: "none",
  },
  searchButton: {
    padding: "0 1.5rem",
    backgroundColor: "#4f46e5",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background-color 0.2s",
    whiteSpace: "nowrap", // Empêche le texte de passer à la ligne
  },
  errorBox: {
    backgroundColor: "#fee2e2",
    color: "#991b1b",
    padding: "1rem",
    borderRadius: "8px",
    textAlign: "center",
  },
  contentArea: {
    minHeight: "200px", // Hauteur mini pour éviter le "saut" de page
  },
  tableWrapper: {
    width: "100%",
    overflowX: "auto",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    minWidth: "600px",
  },
  theadRow: {
    borderBottom: "2px solid #e5e7eb",
  },
  th: {
    padding: "1rem",
    textAlign: "left",
    fontSize: "0.75rem",
    fontWeight: "700",
    textTransform: "uppercase",
    color: "#6b7280",
    letterSpacing: "0.05em",
  },
  tr: {
    borderBottom: "1px solid #f3f4f6",
  },
  td: {
    padding: "1rem",
    verticalAlign: "middle",
    color: "#1f2937",
  },
  badge: {
    display: "inline-block",
    padding: "0.25rem 0.75rem",
    backgroundColor: "#e0e7ff",
    color: "#3730a3",
    borderRadius: "999px",
    fontSize: "0.875rem",
    fontWeight: "600",
  },
  loadingState: {
    textAlign: "center",
    padding: "3rem",
    color: "#6b7280",
  },
  emptyState: {
    textAlign: "center",
    padding: "3rem",
    color: "#9ca3af",
    fontStyle: "italic",
    backgroundColor: "#f9fafb",
    borderRadius: "8px",
  },
};