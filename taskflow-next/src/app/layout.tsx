import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { NavLink } from "@/components/NavLink";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ThemeProvider } from "@/context/ThemeContext";
import { THEME_KEY } from "@/lib/theme";
import "./globals.css";

// Titre de l'onglet + description pour Google
export const metadata: Metadata = {
  title: "TaskFlow",
  description: "Projets et tâches — M2 ESIEE-IT",
};

// Exécuté par le navigateur AVANT l'affichage : applique le thème enregistré
// (sinon la page s'afficherait d'abord en clair, puis basculerait en sombre)
const themeScript = `try{var t=JSON.parse(localStorage.getItem("${THEME_KEY}"));if(t==="dark"||t==="light")document.documentElement.dataset.theme=t}catch(e){}`;

type Props = { children: ReactNode };

// Mise en page commune : elle entoure TOUTES les pages
export default function RootLayout({ children }: Props) {
  return (
    // suppressHydrationWarning : data-theme est posé par le script ci-dessous, et
    // certaines extensions (LanguageTool…) ajoutent des attributs à <html> avant
    // React ; ne masque que les attributs de cette balise
    <html lang="fr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ThemeProvider>
          <div className="app">
            <header className="topbar">
              <Link href="/" className="brand">
                TaskFlow
              </Link>
              <nav className="nav" aria-label="Navigation principale">
                <NavLink href="/" end>
                  Projets
                </NavLink>
                <NavLink href="/projects/new" end>
                  Nouveau projet
                </NavLink>
                <NavLink href="/about">À propos</NavLink>
              </nav>
              <ThemeToggle />
            </header>
            <main>{children}</main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
