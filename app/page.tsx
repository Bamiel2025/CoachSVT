'use client';

import React from 'react';
import Link from 'next/link';
import { useQuizStore } from '@/store/quiz-store';
import { Play, UploadCloud, BookOpen, Star, Trophy } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Home() {
  const { questionBank, setActiveTheme, resetBank } = useQuizStore();
  const router = useRouter();

  useEffect(() => {
    // Migration check: if the store exists but doesn't have the 50 MCQs or multi-page support
    const totalMcqs = questionBank.reduce((acc, q) => acc + (q.mcqs?.length || 0), 0);
    const hasMultiPages = questionBank.some(q => q.allPages && q.allPages.length > 1);

    const hasSpellingError = questionBank.some(q => q.theme.includes('organics'));

    // We expect 50 pre-loaded MCQs. If less or spelling error, force refresh from PRELOADED_DATA.
    if (questionBank.length > 0 && (totalMcqs < 50 || !hasMultiPages || hasSpellingError)) {
      console.log("Old data or spelling error detected. Syncing...");
      resetBank();
      window.location.reload();
    }
  }, [questionBank, resetBank]);

  // Extract unique themes and count questions
  const themes = Array.from(new Set(questionBank.map(q => q.theme))).map(theme => {
    const questions = questionBank.filter(q => q.theme === theme);
    return {
      name: theme,
      count: questions.length,
      mcqs: questions.reduce((acc, q) => acc + q.mcqs.length, 0),
      editorials: questions.reduce((acc, q) => acc + q.editorial.length, 0),
    };
  });

  const handleStartQuiz = (theme: string) => {
    setActiveTheme(theme);
    router.push('/quiz');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 py-8">
      {/* Hero Section */}
      <section className="text-center space-y-6 py-12">
        <h1 className="text-5xl font-extrabold tracking-tight bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent pb-2">
          Maîtrisez le Brevet SVT
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
          Votre coach personnel IA. Entraînez-vous sur de vraies annales, recevez des conseils méthodologiques et progressez à votre rythme.
        </p>

        {questionBank.length === 0 && (
          <div className="flex justify-center">
            <Link href="/import" className="glass-button bg-blue-600/20 px-8 py-3 rounded-full flex items-center gap-2 text-blue-700 dark:text-blue-300 font-bold hover:bg-blue-600/30 transition-all">
              <UploadCloud size={20} />
              Importer des Annales pour commencer
            </Link>
          </div>
        )}
      </section>

      {/* Themes Grid */}
      {questionBank.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <BookOpen className="text-blue-500" />
              Thèmes Disponibles
            </h2>
            <div className="flex gap-4 items-center">
              <button
                onClick={() => {
                  if (confirm("Réinitialiser toutes les annales ? Vos imports manuels seront perdus.")) {
                    useQuizStore.getState().resetBank();
                    window.location.reload();
                  }
                }}
                className="text-xs font-bold text-slate-400 hover:text-red-500 transition-colors"
                title="Force la mise à jour des 50 QCM et documents"
              >
                Réinitialiser la base
              </button>
              <Link href="/import" className="text-sm font-medium text-blue-500 hover:underline">
                + Ajouter d'autres sujets
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {themes.map((theme) => (
              <div key={theme.name} className="glass-panel rounded-2xl p-6 group hover:-translate-y-1 transition-transform duration-300 relative overflow-hidden">
                <div className="relative z-10 space-y-4">
                  <div className="flex justify-between items-start">
                    <h3 className="text-xl font-bold line-clamp-2 min-h-[3.5rem]">{theme.name}</h3>
                    <div className="bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 px-2 py-1 rounded text-xs font-bold whitespace-nowrap">
                      {theme.count} Fiches
                    </div>
                  </div>

                  <div className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-cyan-400" />
                      {theme.mcqs} Questions QCM
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-purple-400" />
                      {theme.editorials} Sujets Rédaction
                    </div>
                  </div>

                  <button
                    onClick={() => handleStartQuiz(theme.name)}
                    className="w-full mt-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-500/25"
                  >
                    <Play size={18} fill="currentColor" />
                    Lancer le Quiz
                  </button>
                </div>

                {/* Decorative background blob */}
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-all" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Methodology Teaser */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
        <div className="bg-orange-50 dark:bg-orange-950/30 p-6 rounded-xl border border-orange-100 dark:border-orange-900/50">
          <Star className="text-orange-500 mb-4" />
          <h3 className="font-bold text-lg mb-2">Méthodologie</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Apprenez à analyser les documents (titre, axes, unités) avant de répondre.
          </p>
        </div>
        <div className="bg-purple-50 dark:bg-purple-950/30 p-6 rounded-xl border border-purple-100 dark:border-purple-900/50">
          <BookOpen className="text-purple-500 mb-4" />
          <h3 className="font-bold text-lg mb-2">Connaissances</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Révisez les définitions clés et les schémas bilans indispensables.
          </p>
        </div>
        <div className="bg-green-50 dark:bg-green-950/30 p-6 rounded-xl border border-green-100 dark:border-green-900/50">
          <Trophy className="text-green-500 mb-4" />
          <h3 className="font-bold text-lg mb-2">Rédaction</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Structurez vos réponses : "Je vois que...", "Or je sais que...", "Donc je conclus...".
          </p>
        </div>
      </section>
    </div>
  );
}
