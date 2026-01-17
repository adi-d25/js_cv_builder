import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../styles/index.css";

import { App } from "./App.jsx";

createRoot(document.querySelector(".cv-container")).render(
    <StrictMode>
        <App />
    </StrictMode>
);
