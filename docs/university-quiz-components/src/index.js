import React from "react";
import ReactDOM from "react-dom";
import App from "./App";
import "windi.css";
import "./style.css";

export function renderQuizData() {
  ReactDOM.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
    document.getElementById("root")
  );
}

window.renderQuizData = renderQuizData;
