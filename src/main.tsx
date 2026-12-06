import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import Desktop from "./os/Desktop";
import "./os/system.css";
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Desktop />
    </BrowserRouter>
  </React.StrictMode>,
);
