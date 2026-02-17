import { createBrowserRouter } from "react-router-dom";
import { PlayPage } from "../pages/PlayPage";
import { LeaderboardPage } from "../pages/LeaderboardPage";
import { GamesHistoryPage } from "../pages/GamesHistoryPage";

export const router = createBrowserRouter([
  { path: "/", element: <PlayPage /> },
  { path: "/leaderboard", element: <LeaderboardPage /> },
  { path: "/history", element: <GamesHistoryPage /> },
]);
