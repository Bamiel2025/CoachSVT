'use client';

import React, { useState } from 'react';
import { CheckCircle, XCircle, ArrowRight } from 'lucide-react';
import { clsx } from 'clsx';
import { DocumentViewer } from './DocumentViewer';

interface McqCardProps {
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
    allPages?: string[];
    onComplete: (isCorrect: boolean) => void;
}

export const McqCard: React.FC<McqCardProps> = ({ question, options, correctAnswer, explanation, allPages, onComplete }) => {
    const [selected, setSelected] = useState<number | null>(null);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSelect = (idx: number) => {
        if (isSubmitted) return;
        setSelected(idx);
        setIsSubmitted(true);
    };

    return (
        <div className={clsx("grid gap-8 h-full", allPages ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1")}>
            <div className="space-y-6">
                <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
                    <span className="text-xs font-bold text-blue-500 tracking-wider uppercase block mb-2">Question à Choix Multiple</span>
                    <h3 className="text-xl font-bold mb-6 text-slate-800 dark:text-white">{question}</h3>

                    <div className="space-y-3">
                        {options.map((opt, idx) => {
                            const isSelected = selected === idx;
                            const isCorrect = idx === correctAnswer;
                            let statusClass = "border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800";

                            if (isSubmitted) {
                                if (isCorrect) statusClass = "bg-green-50 dark:bg-green-900/30 border-green-500 text-green-700 dark:text-green-300";
                                else if (isSelected) statusClass = "bg-red-50 dark:bg-red-900/30 border-red-500 text-red-700 dark:text-red-300";
                            } else if (isSelected) {
                                statusClass = "border-blue-500 bg-blue-50 dark:bg-blue-900/30";
                            }

                            return (
                                <button
                                    key={idx}
                                    onClick={() => handleSelect(idx)}
                                    disabled={isSubmitted}
                                    className={clsx(
                                        "w-full text-left p-4 rounded-xl border-2 transition-all flex items-center justify-between group",
                                        statusClass
                                    )}
                                >
                                    <span>{opt}</span>
                                    {isSubmitted && isCorrect && <CheckCircle size={20} className="text-green-500" />}
                                    {isSubmitted && isSelected && !isCorrect && <XCircle size={20} className="text-red-500" />}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {isSubmitted && (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className={clsx(
                            "p-4 rounded-xl border mb-4",
                            selected === correctAnswer
                                ? "bg-green-50 border-green-200 text-green-800 dark:bg-green-950/30 dark:border-green-800 dark:text-green-200"
                                : "bg-blue-50 border-blue-200 text-blue-800 dark:bg-blue-950/30 dark:border-blue-800 dark:text-blue-200"
                        )}>
                            <p className="font-bold mb-1">{selected === correctAnswer ? "Bravo !" : "Explication :"}</p>
                            <p className="text-sm">{explanation}</p>
                        </div>

                        <button
                            onClick={() => onComplete(selected === correctAnswer)}
                            className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                        >
                            Question Suivante <ArrowRight size={18} />
                        </button>
                    </div>
                )}
            </div>

            {allPages && (
                <div className="h-full overflow-hidden flex flex-col">
                    <DocumentViewer pages={allPages} />
                </div>
            )}
        </div>
    );
};
