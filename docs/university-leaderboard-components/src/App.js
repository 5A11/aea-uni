import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { getLeaderboardResult } from "./api/leaderboard";
import LeaderBoard from "./pages/leaderboard";

// getLeaderboardResult;

const router = createBrowserRouter([
  {
    path: "/leaderboard",
    element: <LeaderBoard />,
    loader: () => getLeaderboardResult(),
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
