'use client';

import React, { useState } from 'react';
import { PdfUploader } from '@/components/PdfUploader';
import { convertPdfToImages, PdfPageImage } from '@/lib/pdf-utils';
import { analyzePageContent, QuizData } from '@/actions/analyze-pdf';
import { saveExtractedImage } from '@/actions/save-assets';
import { useQuizStore, QuestionBankItem } from '@/store/quiz-store';
import { Check, AlertCircle, Loader2, Save, Terminal } from 'lucide-react';

export default function ImportClient() {
    const [logs, setLogs] = useState<string[]>([]);
    const [extractedItems, setExtractedItems] = useState<QuestionBankItem[]>([]);
    const [isProcessing, setIsProcessing] = useState(false);
    const [showManual, setShowManual] = useState(false);
    const [manualJson, setManualJson] = useState('');
    const { importContent } = useQuizStore();

    const handleManualImport = () => {
        try {
            const data = JSON.parse(manualJson);
            const items = Array.isArray(data) ? data : [data];

            const formatted = items.map((item: any) => {
                // Determine theme
                const theme = item.theme || item.title || "Thème inconnu";

                // Determine editorial questions
                const editorial = item.editorial || (item.questions ? item.questions.map((q: any) => ({
                    question: q.content || q.question || "Question sans libellé",
                    answerKey: q.answerKey || q.correction || "Aucune correction fournie",
                    gradingScale: q.gradingScale || q.points ? `${q.points} points` : ""
                })) : []);

                // Detect MCQs if editorial contains "QCM" (basic logic)
                const finalEditorial = editorial.filter((q: any) => !q.question.toLowerCase().includes('qcm'));
                const mcqsFromQuestions = editorial.filter((q: any) => q.question.toLowerCase().includes('qcm')).map((q: any) => ({
                    question: q.question,
                    options: ["A", "B", "C", "D"], // Placeholders
                    correctAnswer: 0,
                    explanation: "Note: Cette question a été importée comme QCM manuel. Vérifiez les options."
                }));

                return {
                    id: crypto.randomUUID(),
                    sourceFile: item.sourceFile || item.filename || "Import Manuel",
                    sourcePage: item.sourcePage || 1,
                    pageImage: item.pageImage || "",
                    theme,
                    documents: item.documents || [{ type: "texte", description: item.description || "Description non fournie" }],
                    mcqs: [...(item.mcqs || []), ...mcqsFromQuestions],
                    editorial: finalEditorial,
                    allPages: item.allPages || []
                } as QuestionBankItem;
            });

            setExtractedItems(prev => [...prev, ...formatted]);
            setShowManual(false);
            setManualJson('');
        } catch (e) {
            console.error("Manual Import Error:", e);
            alert("JSON Invalide ou incomplet. Vérifie que c'est une liste d'objets [{}, {}].");
        }
    };

    const addLog = (msg: string) => setLogs(prev => [...prev, msg]);

    const processFile = async (file: File) => {
        setIsProcessing(true);
        setLogs([]);
        setExtractedItems([]);

        try {
            addLog(`Lecture de ${file.name}...`);
            // 1. Convert to Images
            const images = await convertPdfToImages(file);
            addLog(`${images.length} pages extraites. Analyse IA en cours...`);

            const newItems: QuestionBankItem[] = [];

            // 2. Analyze each page
            for (const img of images) {
                try {
                    // a. Save image to disk first (persisted URL for students)
                    addLog(`Enregistrement image page ${img.pageNumber}...`);
                    const safeName = `${file.name.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_p${img.pageNumber}.jpg`;
                    const savedPath = await saveExtractedImage(img.dataUrl, safeName);

                    // b. Analyze (if quota allows)
                    addLog(`Analyse IA de la page ${img.pageNumber}...`);
                    const analysis = await analyzePageContent(img.dataUrl);

                    if (analysis && (analysis.mcqs.length > 0 || analysis.editorial.length > 0)) {
                        newItems.push({
                            id: crypto.randomUUID(),
                            sourceFile: file.name,
                            sourcePage: img.pageNumber,
                            pageImage: savedPath, // Use the disk path instead of huge base64
                            allPages: analysis.allPages || [],
                            ...analysis
                        } as QuestionBankItem);
                    }
                } catch (e) {
                    console.error(e);
                    addLog(`Note page ${img.pageNumber}: ${e instanceof Error ? e.message : 'Inconnue'}`);

                    // If analysis failed but image saved, we can still add a placeholder for manual filling
                    // or just log that the image is available at savedPath.
                }
            }

            setExtractedItems(newItems);
            addLog("Analyse terminée ! Vérifiez les résultats ci-dessous.");

        } catch (error) {
            console.error(error);
            addLog("Erreur critique lors de l'import.");
        } finally {
            setIsProcessing(false);
        }
    };

    const handleSave = () => {
        importContent(extractedItems);
        alert(`${extractedItems.length} fiches ajoutées à la banque de questions !`);
        setExtractedItems([]);
        setLogs([]);
    };

    return (
        <div className="max-w-5xl mx-auto p-6 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-2">
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                        Import des Annales
                    </h1>
                    <p className="text-slate-500">
                        Transformez vos fichiers PDF en Quizz interactifs grâce à l'IA.
                    </p>
                </div>
                <button
                    onClick={() => setShowManual(!showManual)}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 hover:text-blue-600 border border-slate-200 rounded-lg transition-colors bg-white hover:bg-blue-50"
                >
                    <Terminal size={16} /> Import Manuel (JSON)
                </button>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6">
                {showManual ? (
                    <div className="space-y-4 animate-in fade-in zoom-in-95 duration-300">
                        <div className="flex items-center justify-between">
                            <h3 className="font-bold">Coller le JSON extrait</h3>
                            <button onClick={() => setShowManual(false)} className="text-xs text-slate-500 hover:text-slate-800 underline">Annuler</button>
                        </div>
                        <textarea
                            value={manualJson}
                            onChange={(e) => setManualJson(e.target.value)}
                            placeholder='Colle ici le JSON généré par ChatGPT/Claude...'
                            className="w-full h-48 p-4 font-mono text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:ring-2 ring-blue-500 outline-none"
                        />
                        <button
                            onClick={handleManualImport}
                            disabled={!manualJson.trim()}
                            className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors disabled:opacity-50"
                        >
                            Traiter le JSON
                        </button>
                    </div>
                ) : (
                    <PdfUploader onFileSelect={processFile} isProcessing={isProcessing} />
                )}

                {/* Logs Area */}
                {logs.length > 0 && (
                    <div className="mt-4 p-4 bg-slate-50 dark:bg-slate-950 rounded-lg text-sm font-mono max-h-40 overflow-y-auto border border-slate-100 dark:border-slate-900">
                        {logs.map((log, i) => (
                            <div key={i} className="text-slate-600 dark:text-slate-400 py-1 border-b border-slate-100 last:border-0 dark:border-slate-900">
                                {">"} {log}
                            </div>
                        ))}
                        {isProcessing && <div className="text-blue-500 animate-pulse mt-2 flex items-center gap-2"><Loader2 className="w-3 h-3 animate-spin" /> Traitement en cours...</div>}
                    </div>
                )}
            </div>

            {/* Results Preview */}
            {extractedItems.length > 0 && (
                <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-semibold flex items-center gap-2">
                            <Check className="text-green-500" />
                            {extractedItems.length} Éléments extraits
                        </h2>
                        <button
                            onClick={handleSave}
                            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors shadow-lg shadow-green-900/20"
                        >
                            <Save className="w-4 h-4" />
                            Ajouter à la Banque
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {extractedItems.map((item) => (
                            <div key={item.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                                <div className="h-48 overflow-hidden bg-slate-100 relative group">
                                    <img src={item.pageImage} alt="Page preview" className="w-full h-full object-cover object-top opacity-80 group-hover:opacity-100 transition-opacity" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                                        <span className="text-white text-sm font-medium">{item.theme}</span>
                                    </div>
                                </div>
                                <div className="p-4 space-y-4">
                                    <div className="space-y-2">
                                        <h4 className="font-semibold text-sm text-slate-500 uppercase tracking-wider">Documents</h4>
                                        <ul className="text-sm list-disc list-inside text-slate-700 dark:text-slate-300">
                                            {item.documents.map((d, i) => <li key={i}>{d.type}: {d.description}</li>)}
                                        </ul>
                                    </div>
                                    <div className="space-y-2">
                                        <h4 className="font-semibold text-sm text-slate-500 uppercase tracking-wider">Quiz Généré</h4>
                                        <div className="flex gap-2">
                                            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-semibold">{item.mcqs.length} QCM</span>
                                            <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-semibold">{item.editorial.length} Rédaction</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
