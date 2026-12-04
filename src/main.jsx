import React from "react";
import ReactDOM from "react-dom/client";

// Global tokens and base styles load first so component styles can override them.
import "./index.css";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
