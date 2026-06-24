import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./app/App";
import "./index.css";
import { I18nProvider } from "./shared/i18n/context";
import { applyThemePreference, readThemeFromStorage } from "./shared/theme";

applyThemePreference(readThemeFromStorage() ?? "system");

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <I18nProvider>
      <App />
    </I18nProvider>
  </StrictMode>
);
