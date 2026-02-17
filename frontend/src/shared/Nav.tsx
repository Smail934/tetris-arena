import { Link, useLocation } from "react-router-dom";

export function Nav() {
  const { pathname } = useLocation();

  const Item = ({ to, label }: { to: string; label: string }) => (
    <Link
      to={to}
      style={{
        marginRight: 12,
        textDecoration: pathname === to ? "underline" : "none",
      }}
    >
      {label}
    </Link>
  );

  return (
    <div style={{ padding: 16, borderBottom: "1px solid #ddd" }}>
      <Item to="/" label="Play" />
      <Item to="/leaderboard" label="Leaderboard" />
      <Item to="/history" label="Historique" />
    </div>
  );
}
