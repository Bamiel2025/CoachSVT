import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Link from 'next/link';
import { BookOpen, Trophy } from 'lucide-react';

const outfit = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Coach SVT - Préparation Brevet",
  description: "Votre coach IA pour réviser le Brevet des Collèges",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={outfit.className}>
        <nav className="fixed top-0 w-full z-50 glass-panel border-b-0 rounded-none bg-white/70 dark:bg-slate-900/70 border-b border-white/10">
          <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl">
              <span className="bg-gradient-to-r from-blue-500 to-cyan-400 w-8 h-8 rounded-lg flex items-center justify-center text-white">
                <Trophy size={18} />
              </span>
              <span className="text-slate-800 dark:text-white">Coach<span className="text-blue-500">SVT</span></span>
            </Link>

            <div className="flex gap-6 text-sm font-medium">
              <Link href="/" className="hover:text-blue-500 transition-colors">Accueil</Link>
              <Link href="/import" className="flex items-center gap-2 hover:text-blue-500 transition-colors">
                <BookOpen size={16} />
                Importer Annales
              </Link>
            </div>
          </div>
        </nav>

        <main className="pt-24 min-h-screen px-4 pb-12">
          {children}
        </main>
      </body>
    </html>
  );
}
