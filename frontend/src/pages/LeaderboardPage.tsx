import { useEffect, useState } from "react";
import { Nav } from "../shared/Nav";
import { getLeaderboard } from "../features/api/gameApi";
import type { LeaderboardEntryDTO } from "../features/api/gameApi";

export function LeaderboardPage() {
  const [items, setItems] = useState<LeaderboardEntryDTO[]>([]);
  const [error, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    // On charge les 10 meilleurs scores
    getLeaderboard(10)
      .then((res) => {
        setItems(res.items);
        setIsLoading(false);
      })
      .catch((e) => {
        setError(e.message ?? "Erreur lors du chargement");
        setIsLoading(false);
      });
  }, []);

  // Fonction pour afficher une médaille ou le rang
  const getRankDisplay = (index: number) => {
    if (index === 0) return "🥇";
    if (index === 1) return "🥈";
    if (index === 2) return "🥉";
    return `#${index + 1}`;
  };

  return (
    <div style={styles.page}>
      <Nav />
      
      <div style={styles.container}>
        <div style={styles.header}>
          <h1 style={styles.title}>🏆 Classement Général</h1>
          <p style={styles.subtitle}>Les meilleurs scores enregistrés par les joueurs.</p>
        </div>

        {/* Gestion des erreurs */}
        {error && (
          <div style={styles.errorBox}>
            ⚠️ {error}
          </div>
        )}

        {/* État de chargement */}
        {isLoading ? (
          <div style={styles.loadingState}>Chargement du classement...</div>
        ) : (
          <div style={styles.card}>
            {items.length === 0 ? (
              <div style={styles.emptyState}>Aucune partie enregistrée pour le moment.</div>
            ) : (
              <div style={styles.tableWrapper}>
                <table style={styles.table}>
                  <thead>
                    <tr style={styles.theadRow}>
                      <th style={{ ...styles.th, width: "60px", textAlign: "center" }}>Rang</th>
                      <th style={styles.th}>Joueur</th>
                      <th style={{ ...styles.th, textAlign: "right" }}>Score</th>
                      <th style={{ ...styles.th, textAlign: "right" }}>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((it, index) => (
                      <tr key={it.playerName + index} style={styles.tr}>
                        <td style={{ ...styles.td, textAlign: "center", fontSize: "1.2rem" }}>
                          {getRankDisplay(index)}
                        </td>
                        <td style={{ ...styles.td, fontWeight: "600", color: "#1f2937" }}>
                          {it.playerName}
                        </td>
                        <td style={{ ...styles.td, textAlign: "right", fontWeight: "bold", color: "#4f46e5" }}>
                          {it.bestScore.toLocaleString()}
                        </td>
                        <td style={{ ...styles.td, textAlign: "right", color: "#6b7280", fontSize: "0.9rem" }}>
                          {new Date(it.lastPlayedAt).toLocaleDateString("fr-FR", {
                            day: "numeric",
                            month: "short",
                            hour: "2-digit",
                            minute: "2-digit"
                          })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// STYLES
const styles: { [key: string]: React.CSSProperties } = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f3f4f6", // Gris très clair pour le fond de page
    fontFamily: "system-ui, -apple-system, sans-serif",
  },
  container: {
    maxWidth: "1000px",
    margin: "0 auto",
    padding: "2rem",
  },
  header: {
    textAlign: "center",
    marginBottom: "2rem",
  },
  title: {
    fontSize: "2.5rem",
    fontWeight: "800",
    color: "#111827",
    margin: "0 0 0.5rem 0",
  },
  subtitle: {
    color: "#6b7280",
    fontSize: "1.1rem",
    margin: 0,
  },
  card: {
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
    overflow: "hidden", // Pour que les coins du tableau ne dépassent pas
  },
  tableWrapper: {
    width: "100%",
    overflowX: "auto", // Permet le scroll horizontal sur mobile
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    minWidth: "600px", // Force une largeur min pour éviter l'écrasement
  },
  theadRow: {
    backgroundColor: "#f9fafb",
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
    transition: "background-color 0.2s",
  },
  td: {
    padding: "1rem",
    verticalAlign: "middle",
  },
  loadingState: {
    textAlign: "center",
    padding: "3rem",
    color: "#6b7280",
    fontSize: "1.2rem",
  },
  emptyState: {
    textAlign: "center",
    padding: "3rem",
    color: "#9ca3af",
    fontStyle: "italic",
  },
  errorBox: {
    backgroundColor: "#fee2e2",
    color: "#991b1b",
    padding: "1rem",
    borderRadius: "8px",
    marginBottom: "1.5rem",
    textAlign: "center",
    fontWeight: "500",
  },
};