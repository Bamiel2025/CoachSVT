'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useQuizStore, QuestionBankItem } from '@/store/quiz-store';
import { McqCard } from '@/components/quiz/McqCard';
import { EditorialCard } from '@/components/quiz/EditorialCard';
import { Star, Home, RefreshCw } from 'lucide-react';
import { clsx } from 'clsx';

type QuizStep =
    | { type: 'mcq', data: QuestionBankItem['mcqs'][0], allPages: string[] }
    | {
        type: 'editorial',
        data: QuestionBankItem['editorial'][0],
        allPages: string[],
        documents: QuestionBankItem['documents'],
        docRef?: string,
        targetPage?: number,
        methodology?: QuestionBankItem['methodology'],
        questionNumber?: string | number,
        rubricLevels?: QuestionBankItem['editorial'][0]['rubricLevels']
    };

export default function QuizPage() {
    const { questionBank, activeTheme, setActiveTheme } = useQuizStore();
    const router = useRouter();

    const [steps, setSteps] = useState<QuizStep[]>([]);
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const [score, setScore] = useState(0); // Simple point system
    const [isFinished, setIsFinished] = useState(false);

    useEffect(() => {
        if (!activeTheme) {
            router.push('/');
            return;
        }

        // Prepare Quiz Content
        const themeItems = questionBank.filter(q => q.theme === activeTheme);

        if (themeItems.length === 0) {
            router.push('/');
            return;
        }

        // Flatten and Shuffle
        const allMcqs = themeItems.flatMap(item => item.mcqs.map(m => ({
            type: 'mcq' as const,
            data: m,
            allPages: item.allPages || [item.pageImage]
        })));

        const allEditorials = themeItems.flatMap(item => item.editorial.map(e => ({
            type: 'editorial' as const,
            data: e,
            allPages: item.allPages || [item.pageImage],
            documents: item.documents,
            docRef: e.docRef,
            targetPage: e.targetPage,
            methodology: item.methodology,
            questionNumber: e.questionNumber,
            rubricLevels: e.rubricLevels
        })));

        // Utility to shuffle
        const shuffle = (arr: any[]) => arr.sort(() => Math.random() - 0.5);

        const selectedMcqs = shuffle(allMcqs).slice(0, 5);
        const selectedEditorials = shuffle(allEditorials).slice(0, 2);

        setSteps([...selectedMcqs, ...selectedEditorials]);
    }, [activeTheme, questionBank, router]);

    const handleStepComplete = (points: number | boolean) => {
        let stepScore = 0;
        if (typeof points === 'boolean') {
            stepScore = points ? 1 : 0;
        } else {
            stepScore = (points / 5) * 5; // Normalize 0-5 stars to 5 points
        }

        setScore(prev => prev + stepScore);

        if (currentStepIndex < steps.length - 1) {
            setCurrentStepIndex(prev => prev + 1);
        } else {
            setIsFinished(true);
        }
    };

    if (!steps.length) return null;

    if (isFinished) {
        // Max Score: 5 (MCQ) + 10 (2x5 Editorial) = 15.
        const maxScore = 5 + 10;
        const normalizedScore = Math.min(5, Math.max(1, Math.round((score / maxScore) * 5)));

        return (
            <div className="max-w-2xl mx-auto py-12 text-center space-y-8 animate-in zoom-in duration-500">
                <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                    Séance Terminée !
                </h1>

                <div className="bg-white dark:bg-slate-900 p-12 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800 space-y-6">
                    <div className="flex justify-center gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                                key={star}
                                size={48}
                                className={clsx(
                                    "transition-all duration-500",
                                    star <= normalizedScore ? "text-yellow-400 fill-yellow-400 scale-110" : "text-slate-300 dark:text-slate-700"
                                )}
                            />
                        ))}
                    </div>

                    <p className="text-xl font-medium text-slate-600 dark:text-slate-300">
                        Score final : {normalizedScore}/5
                    </p>

                    <div className="pt-8 grid gap-4">
                        <button
                            onClick={() => {
                                // Pick another theme logic? Or just go home.
                                // "enchaine sur un autre thème" -> Go home to pick? Or auto pick?
                                // Let's go Home for now to let user choose.
                                setActiveTheme(null);
                                router.push('/');
                            }}
                            className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold flex items-center justify-center gap-2"
                        >
                            <RefreshCw /> Choisir un autre thème
                        </button>
                        <button
                            onClick={() => router.push('/')}
                            className="w-full py-4 glass-button rounded-xl font-bold flex items-center justify-center gap-2 text-slate-600 dark:text-slate-400"
                        >
                            <Home /> Retour à l'accueil
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    const currentStep = steps[currentStepIndex];

    return (
        <div className="max-w-6xl mx-auto py-6 space-y-6 h-[calc(100vh-8rem)]">
            {/* Progress Bar */}
            <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                    className="h-full bg-blue-500 transition-all duration-500 ease-out"
                    style={{ width: `${((currentStepIndex) / steps.length) * 100}%` }}
                />
            </div>

            <div className="h-full">
                {currentStep.type === 'mcq' ? (
                    <div className="h-full pb-6">
                        <McqCard
                            key={`mcq-${currentStepIndex}`}
                            question={currentStep.data.question}
                            options={currentStep.data.options}
                            correctAnswer={currentStep.data.correctAnswer}
                            explanation={currentStep.data.explanation}
                            allPages={currentStep.allPages}
                            onComplete={handleStepComplete}
                        />
                    </div>
                ) : (
                    <div className="h-full pb-6">
                        <EditorialCard
                            key={`editorial-${currentStepIndex}`}
                            question={currentStep.data.question}
                            documentTitle={currentStep.documents && currentStep.documents[0] ? currentStep.documents[0].description : "Document Annexe"}
                            allPages={currentStep.allPages}
                            correctionKey={currentStep.data.answerKey}
                            gradingScale={currentStep.data.gradingScale}
                            docRef={currentStep.docRef}
                            targetPage={currentStep.targetPage}
                            points={currentStep.data.points}
                            competences={currentStep.data.competences}
                            methodology={currentStep.methodology}
                            questionNumber={currentStep.questionNumber}
                            rubricLevels={currentStep.rubricLevels}
                            onComplete={handleStepComplete}
                        />
                    </div>
                )}
            </div>
        </div>
    );
}
