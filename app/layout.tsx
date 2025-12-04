import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import Header from "./components/Header";
import Footer from "./components/Footer";

export const metadata = {
  title: "GL Digital Studio | Sites web, visibilité, contenu,marketing & accompagnement digital",
  description:
    "Création de sites internet, visibilité en ligne, création de contenu,marketing digital et accompagnement pour indépendants et petites entreprises.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-screen flex flex-col">
        {/* HEADER */}
        <Header />

        {/* CONTENT */}
        <main className="flex-1">{children}</main>

        {/* FOOTER */}
        <Footer />
      </body>
    </html>
  );
}
