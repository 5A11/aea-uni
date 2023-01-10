import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "windi.css";
import "./style.css";

const container = document.getElementById("leaderboard_app");

let run = 0;

while (!run) {
  if (container) {
    run = 1;
  }
}
const root = createRoot(container);
root.render(<App />);
