import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LeaderBoard from "./pages/leaderboard";

const router = createBrowserRouter([
  {
    path: "/leaderboard",
    element: <LeaderBoard />,
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
