import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";

import { router } from "./app/router.jsx";
import { validatePortfolioContent } from "./content/index.js";
import "@fontsource-variable/space-grotesk/wght.css";
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/jetbrains-mono/wght.css";
import "./styles/reset.css";
import "./styles/tokens.css";
import "./styles/global.css";
import "./styles/utilities.css";

if (import.meta.env.DEV) {
  const contentValidation = validatePortfolioContent();

  if (!contentValidation.valid) {
    console.error(
      `Portfolio content validation failed:\n${contentValidation.errors.join("\n")}`,
    );
  }
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
