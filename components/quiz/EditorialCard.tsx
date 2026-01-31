'use client';

import React, { useState } from 'react';
import { evaluateAnswer } from '@/actions/coach';
import { Send, AlertTriangle, CheckCircle, Info, Loader2, Book } from 'lucide-react';
import { clsx } from 'clsx';
import { MethodologyGuide } from '../MethodologyGuide';
import { DocumentViewer } from './DocumentViewer';

interface EditorialCardProps {
    question: string;
    documentTitle: string;
    allPages: string[];
    correctionKey: string;
    gradingScale: string;
    docRef?: string;
    targetPage?: number;
    points?: number | string;
    competences?: string[];
    methodology?: { type: string, description: string, questions_concernees: string[] }[];
    questionNumber?: string | number;
    rubricLevels?: { n1?: string, n2?: string, n3?: string, n4: string };
    onComplete: (score: number) => void;
}

export const EditorialCard: React.FC<EditorialCardProps> = ({
    question, documentTitle, allPages, correctionKey, gradingScale, docRef, targetPage, onComplete,
    points, competences, methodology, questionNumber, rubricLevels
}) => {
    const [answer, setAnswer] = useState('');
    const [attempt, setAttempt] = useState(1);
    const [feedback, setFeedback] = useState<string | null>(null);
    const [isEvaluating, setIsEvaluating] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [showMethodology, setShowMethodology] = useState(false);
    const [rubric, setRubric] = useState<{ n1: string, n2: string, n3: string, n4: string } | null>(null);
    const [currentLevel, setCurrentLevel] = useState<number>(1);
    const [modelAnswer, setModelAnswer] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<'feedback' | 'myAnswer' | 'rubric'>('feedback');
    const [lastSubmittedAnswer, setLastSubmittedAnswer] = useState('');

    const handleSubmit = async () => {
        if (!answer.trim()) return;
        setIsEvaluating(true);

        setLastSubmittedAnswer(answer);
        setActiveTab('feedback');

        // Call AI Coach
        const result = await evaluateAnswer(question, correctionKey, answer, attempt, {
            points,
            competences,
            rubricLevels,
            methodology: methodology?.filter(m => {
                // Approximate match for question number or tag
                // In SVT Brevet JSON, questions_concernees is often ["1", "2a", etc]
                // We might need a better matching but for now we pass all theme methodologies 
                // and let the LLM filter OR we pass only relevant ones.
                // Since editorial names might vary, passing all methodologies for the theme is safer.
                return true;
            })
        });

        setIsEvaluating(false);
        setFeedback(result.feedback);
        if (result.rubric) setRubric(result.rubric);
        setCurrentLevel(result.currentLevel);
        if (result.modelAnswer) setModelAnswer(result.modelAnswer);

        if (result.isCorrect) {
            setIsSuccess(true);
            setAttempt(4); // Immediate closure
        } else {
            // Logic for 3 attempts
            if (attempt >= 3) {
                setIsSuccess(false);
                setAttempt(4); // Finish anyway after 3rd attempt
            }
        }

        // Increment attempt AFTER evaluation if not finished
        if (!result.isCorrect && attempt < 3) {
            setAttempt(prev => prev + 1);
        }
    };

    const handleNext = () => {
        // Points mapping based on level (N1=1, N2=2, N3=4, N4=5 for stars)
        const scoreRating = currentLevel === 4 ? 5 : currentLevel === 3 ? 4 : currentLevel === 2 ? 2 : 1;
        onComplete(scoreRating);
    };

    return (
        <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
                {/* Left Column: Chat & Question */}
                <div className="flex flex-col space-y-6">
                    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex flex-col">
                                <span className="text-xs font-bold text-purple-500 tracking-wider uppercase block">Question de Rédaction</span>
                                <span className="text-[10px] text-slate-400">Tentative {Math.min(attempt, 3)}/3</span>
                            </div>
                            <button
                                onClick={() => setShowMethodology(true)}
                                className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors"
                            >
                                <Book size={14} /> Aide Méthodo
                            </button>
                        </div>
                        <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-4">{question}</h3>

                        <div className="bg-slate-50 dark:bg-slate-950/50 p-4 rounded-lg border border-slate-100 dark:border-slate-800 text-sm text-slate-600 dark:text-slate-400">
                            <p className="font-semibold mb-1 flex items-center gap-2">
                                <Info size={14} /> Guide des documents :
                            </p>
                            <p className="font-medium text-slate-800 dark:text-slate-200">
                                {questionNumber && <span className="text-blue-500 mr-1">Question {questionNumber} :</span>} {docRef || documentTitle}
                            </p>
                            {targetPage !== undefined && (
                                <p className="text-[10px] mt-1 opacity-70">
                                    (Le visualiseur a été centré sur la page {targetPage + 1})
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Main Feedback & Input Area */}
                    <div className="flex-1 flex flex-col min-h-0 space-y-4">
                        {/* Tab Navigation */}
                        {(feedback || attempt === 4) && (
                            <div className="flex border-b border-slate-200 dark:border-slate-800 shrink-0">
                                <button
                                    onClick={() => setActiveTab('feedback')}
                                    className={clsx(
                                        "px-4 py-2 text-xs font-bold transition-colors border-b-2",
                                        activeTab === 'feedback' ? "border-blue-500 text-blue-600" : "border-transparent text-slate-400"
                                    )}
                                >
                                    Conseils
                                </button>
                                <button
                                    onClick={() => setActiveTab('myAnswer')}
                                    className={clsx(
                                        "px-4 py-2 text-xs font-bold transition-colors border-b-2",
                                        activeTab === 'myAnswer' ? "border-blue-500 text-blue-600" : "border-transparent text-slate-400"
                                    )}
                                >
                                    Ma réponse
                                </button>
                                <button
                                    onClick={() => setActiveTab('rubric')}
                                    className={clsx(
                                        "px-4 py-2 text-xs font-bold transition-colors border-b-2",
                                        activeTab === 'rubric' ? "border-blue-500 text-blue-600" : "border-transparent text-slate-400"
                                    )}
                                >
                                    Grille de référence
                                </button>
                            </div>
                        )}

                        <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                            {activeTab === 'feedback' && feedback && (
                                <div className={clsx(
                                    "p-4 rounded-xl border animate-in slide-in-from-bottom-2",
                                    isSuccess
                                        ? "bg-green-50 border-green-200 text-green-800 dark:bg-green-900/20 dark:border-green-800 dark:text-green-300"
                                        : "bg-orange-50 border-orange-200 text-orange-800 dark:bg-orange-900/20 dark:border-orange-800 dark:text-orange-300"
                                )}>
                                    <div className="flex gap-3">
                                        {isSuccess ? <CheckCircle size={24} className="shrink-0" /> : <AlertTriangle size={24} className="shrink-0" />}
                                        <div>
                                            <p className="font-bold">
                                                {isSuccess
                                                    ? "Excellent ! Niveau 4 atteint."
                                                    : (attempt <= 3 ? `Conseil pour passer au Niveau ${currentLevel + 1} :` : "Correction complète :")}
                                            </p>
                                            <p className="text-sm italic opacity-90 mb-1">Tu es actuellement au Niveau {currentLevel} (Maîtrise {currentLevel === 1 ? 'Insuffisante' : currentLevel === 2 ? 'Fragile' : 'Satisfaisante'}).</p>
                                            <p>{feedback}</p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'myAnswer' && lastSubmittedAnswer && (
                                <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-800 animate-in fade-in duration-300">
                                    <p className="text-[10px] uppercase font-bold text-slate-400 mb-2">Ta production :</p>
                                    <p className="text-sm whitespace-pre-wrap italic">"{lastSubmittedAnswer}"</p>
                                </div>
                            )}

                            {activeTab === 'rubric' && (
                                <div className="space-y-3 animate-in fade-in duration-300">
                                    {[
                                        { l: 4, label: "Très bonne maîtrise", color: "bg-green-100 text-green-700", def: rubricLevels?.n4 },
                                        { l: 3, label: "Satisfaisant", color: rubricLevels?.n3 ? "bg-blue-100 text-blue-700" : "hidden", def: rubricLevels?.n3 },
                                        { l: 2, label: "Fragile", color: rubricLevels?.n2 ? "bg-orange-100 text-orange-700" : "hidden", def: rubricLevels?.n2 },
                                        { l: 1, label: "Insuffisant", color: rubricLevels?.n1 ? "bg-red-100 text-red-700" : "hidden", def: rubricLevels?.n1 }
                                    ].map((row) => (
                                        row.def && (
                                            <div key={row.l} className={clsx(
                                                "p-3 rounded-lg border text-xs transition-all",
                                                currentLevel === row.l ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20 shadow-sm" : "border-slate-100 dark:border-slate-800 opacity-60"
                                            )}>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className={clsx("px-1.5 py-0.5 rounded text-[10px] font-bold uppercase", row.color)}>Niveau {row.l}</span>
                                                    <span className="font-bold">{row.label}</span>
                                                    {currentLevel === row.l && <CheckCircle size={12} className="text-blue-500" />}
                                                </div>
                                                <p className="opacity-80 leading-relaxed">{row.def}</p>
                                            </div>
                                        )
                                    ))}
                                    {!rubricLevels && (
                                        <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900/50 border border-dashed border-slate-200 dark:border-slate-800 text-center">
                                            <p className="text-xs text-slate-500 italic">Grille de référence générique DNB appliquée pour cette question.</p>
                                        </div>
                                    )}
                                </div>
                            )}

                            {attempt === 4 && modelAnswer && activeTab === 'feedback' && (
                                <div className="mt-4 p-5 rounded-xl border border-blue-200 bg-blue-50/50 dark:bg-blue-900/10 dark:border-blue-800 animate-in fade-in zoom-in-95 duration-500">
                                    <div className="flex items-center gap-2 mb-3 text-blue-700 dark:text-blue-400">
                                        <div className="p-1.5 bg-blue-100 dark:bg-blue-800 rounded-lg">
                                            <Book size={18} />
                                        </div>
                                        <h4 className="font-bold text-sm uppercase tracking-wider">Rédaction de référence</h4>
                                    </div>
                                    <div className="prose prose-sm dark:prose-invert max-w-none">
                                        <p className="text-slate-800 dark:text-slate-200 leading-relaxed italic">
                                            « {modelAnswer} »
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>

                        {attempt === 4 ? (
                            <button onClick={handleNext} className="glass-button bg-slate-900 text-white dark:bg-white dark:text-slate-900 w-full py-4 rounded-xl font-bold shrink-0">
                                Continuer vers le score
                            </button>
                        ) : (
                            <div className="relative shrink-0">
                                <textarea
                                    value={answer}
                                    onChange={(e) => setAnswer(e.target.value)}
                                    disabled={isEvaluating}
                                    placeholder="Rédige ta réponse ici..."
                                    className="w-full p-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 focus:ring-2 ring-blue-500 outline-none h-32 resize-none"
                                />
                                <button
                                    onClick={handleSubmit}
                                    disabled={isEvaluating || !answer}
                                    className="absolute bottom-4 right-4 bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg disabled:opacity-50 transition-colors"
                                >
                                    {isEvaluating ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Column: Document Viewer */}
                <div className="h-full overflow-hidden flex flex-col">
                    <DocumentViewer pages={allPages} initialPage={targetPage} key={targetPage} />
                </div>
            </div>

            {showMethodology && <MethodologyGuide onClose={() => setShowMethodology(false)} />}
        </>
    );
};
