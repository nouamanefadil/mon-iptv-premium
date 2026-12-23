import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App path={window.location.pathname} />
  </StrictMode>
);

// Built pages already contain the rendered app; the dev server only has the static fallback.
if (root.querySelector(".site-shell")) hydrateRoot(root, app);
else createRoot(root).render(app);
