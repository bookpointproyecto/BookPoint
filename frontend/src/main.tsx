import { createRoot } from "react-dom/client";
import { AuthProvider } from "./Contexto/AuthProvider.tsx";
import { ThemeProvider } from "./Contexto/ThemeContext.tsx";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter } from "react-router";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <ThemeProvider>
      <AuthProvider>
        <App />
      </AuthProvider>
    </ThemeProvider>
  </BrowserRouter>,
);
