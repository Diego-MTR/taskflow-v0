"use client";

import { createContext, useContext, useSyncExternalStore, type ReactNode } from "react";
import { THEME_KEY } from "@/lib/theme";

type Theme = "light" | "dark";
type ThemeContextValue = { theme: Theme; toggleTheme: () => void };

// Le thème est porté par l'attribut data-theme de <html> : il est posé avant
// l'affichage par le script de layout.tsx (pas de flash blanc en mode sombre).
function readTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

// Prévient React à chaque changement de data-theme
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

// 1. Créer le contexte (null = « pas de fournisseur au-dessus »)
const ThemeContext = createContext<ThemeContextValue | null>(null);

// 2. Le fournisseur : lit le thème et le partage
export function ThemeProvider({ children }: { children: ReactNode }) {
  // Sur le serveur, on ne connaît pas le choix du visiteur : "light" par défaut
  const theme = useSyncExternalStore(subscribe, readTheme, () => "light" as Theme);

  function toggleTheme() {
    const next: Theme = theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, JSON.stringify(next));
    } catch {
      // stockage indisponible (navigation privée…) : le thème vaut pour la session
    }
  }

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

// 3. Un hook pour lire le contexte depuis n'importe quel composant client
export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === null) {
    throw new Error("useTheme doit être utilisé à l'intérieur de <ThemeProvider>");
  }
  return context;
}
