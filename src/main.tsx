import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Tipografías
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource/poppins/800.css";

import "@fontsource-variable/dm-sans";

// Estilos globales
import "./index.css";

// Aplicación
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
