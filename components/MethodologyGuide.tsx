'use client';

import React, { useState } from 'react';
import { BookOpen, Eye, Brain, PenTool, X } from 'lucide-react';
import { clsx } from 'clsx';

interface MethodologyGuideProps {
    onClose: () => void;
}

export const MethodologyGuide: React.FC<MethodologyGuideProps> = ({ onClose }) => {
    const [activeTab, setActiveTab] = useState<'verbs' | 'graph' | 'argumentation'>('verbs');

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white dark:bg-slate-900 w-full max-w-4xl rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 flex flex-col max-h-[90vh] overflow-hidden animate-in zoom-in-95 duration-300">

                {/* Header */}
                <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-2 rounded-lg text-white">
                            <BookOpen size={24} />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Méthodologie DNB</h2>
                            <p className="text-sm text-slate-500">Les clés pour réussir votre Brevet SVT</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
                        <X size={24} />
                    </button>
                </div>

                {/* Content Layout */}
                <div className="flex flex-1 overflow-hidden flex-col md:flex-row">

                    {/* Sidebar Navigation */}
                    <div className="w-full md:w-64 bg-slate-50 dark:bg-slate-950/50 p-4 border-r border-slate-100 dark:border-slate-800 flex flex-row md:flex-col gap-2 overflow-x-auto">
                        <button
                            onClick={() => setActiveTab('verbs')}
                            className={clsx("flex items-center gap-3 p-3 rounded-xl transition-all whitespace-nowrap", activeTab === 'verbs' ? "bg-white dark:bg-slate-800 shadow-sm text-blue-600 dark:text-blue-400 font-bold" : "text-slate-600 dark:text-slate-400 hover:bg-white/50")}
                        >
                            <PenTool size={18} /> Décrypter les Consignes
                        </button>
                        <button
                            onClick={() => setActiveTab('graph')}
                            className={clsx("flex items-center gap-3 p-3 rounded-xl transition-all whitespace-nowrap", activeTab === 'graph' ? "bg-white dark:bg-slate-800 shadow-sm text-purple-600 dark:text-purple-400 font-bold" : "text-slate-600 dark:text-slate-400 hover:bg-white/50")}
                        >
                            <Eye size={18} /> Analyser un Graphique
                        </button>
                        <button
                            onClick={() => setActiveTab('argumentation')}
                            className={clsx("flex items-center gap-3 p-3 rounded-xl transition-all whitespace-nowrap", activeTab === 'argumentation' ? "bg-white dark:bg-slate-800 shadow-sm text-green-600 dark:text-green-400 font-bold" : "text-slate-600 dark:text-slate-400 hover:bg-white/50")}
                        >
                            <Brain size={18} /> Argumenter (Règle d'Or)
                        </button>
                    </div>

                    {/* Main Content Area */}
                    <div className="flex-1 p-8 overflow-y-auto bg-white dark:bg-slate-900">
                        {activeTab === 'verbs' && (
                            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                                <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500">Le Sens Caché des Verbes</h3>
                                <p className="text-slate-600 dark:text-slate-300">Chaque verbe attend une structure de réponse précise. Ne vous piégez pas !</p>

                                <div className="grid gap-4">
                                    <div className="p-4 rounded-xl border border-blue-100 dark:border-blue-900/30 bg-blue-50 dark:bg-blue-900/10">
                                        <div className="font-bold text-blue-700 dark:text-blue-300 mb-1">PRÉCISER / RELEVER</div>
                                        <p className="text-sm">Extraire une information brute du document. <br /><strong>Interdit :</strong> D'interpréter ou d'ajouter ses connaissances.</p>
                                    </div>
                                    <div className="p-4 rounded-xl border border-orange-100 dark:border-orange-900/30 bg-orange-50 dark:bg-orange-900/10">
                                        <div className="font-bold text-orange-700 dark:text-orange-300 mb-1">DÉCRIRE</div>
                                        <p className="text-sm">Dire ce qu'on voit (augmenter, diminuer, stable). <br /><strong>Obligatoire :</strong> Citer des VALEURS CHIFFRÉES avec UNITÉS.<br /><strong>Interdit :</strong> Dire "pourquoi" (la cause).</p>
                                    </div>
                                    <div className="p-4 rounded-xl border border-purple-100 dark:border-purple-900/30 bg-purple-50 dark:bg-purple-900/10">
                                        <div className="font-bold text-purple-700 dark:text-purple-300 mb-1">COMPARER</div>
                                        <p className="text-sm">Points communs et différences.<br /><strong>Outils :</strong> "Plus que", "Moins que", "Contrairement à", "Tandis que".</p>
                                    </div>
                                    <div className="p-4 rounded-xl border border-green-100 dark:border-green-900/30 bg-green-50 dark:bg-green-900/10">
                                        <div className="font-bold text-green-700 dark:text-green-300 mb-1">EXPLIQUER</div>
                                        <p className="text-sm">Faire le lien de cause à effet.<br /><strong>Structure :</strong> "Parce que", "Car"... Utiliser la règle "Je vois / Je sais / Je conclus".</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'graph' && (
                            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                                <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-500">L'Art du Graphique</h3>

                                <div className="glass-panel p-6 rounded-xl border-l-4 border-purple-500">
                                    <ul className="space-y-4">
                                        <li className="flex gap-3">
                                            <span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center font-bold">1</span>
                                            <div>
                                                <strong className="block text-slate-800 dark:text-white">Le Titre</strong>
                                                <span className="text-sm text-slate-500">Repérez "Ce qui est mesuré" en fonction de "Ce qui change".</span>
                                            </div>
                                        </li>
                                        <li className="flex gap-3">
                                            <span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center font-bold">2</span>
                                            <div>
                                                <strong className="block text-slate-800 dark:text-white">Les Variations</strong>
                                                <span className="text-sm text-slate-500">Utilisez 3 mots seulement : <span className="font-mono bg-slate-100 px-1 rounded">Augmenter</span>, <span className="font-mono bg-slate-100 px-1 rounded">Diminuer</span>, <span className="font-mono bg-slate-100 px-1 rounded">Stagner/Stable</span>.<br />Jamais "La courbe monte".</span>
                                            </div>
                                        </li>
                                        <li className="flex gap-3">
                                            <span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center font-bold">3</span>
                                            <div>
                                                <strong className="block text-slate-800 dark:text-white">Valeurs & Unités</strong>
                                                <span className="text-sm text-slate-500">Prouvez ce que vous dites ! "Passe de 10 g/L à 5 g/L". Sans unité, c'est 0 point.</span>
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        )}

                        {activeTab === 'argumentation' && (
                            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                                <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-emerald-500">Justification Scientifique</h3>
                                <p className="text-slate-600 dark:text-slate-300">Pour tout raisonnement (Expliquer, Montrer que, Justifier), utilisez la structure tripartite.</p>

                                <div className="space-y-4">
                                    <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                                        <div className="bg-blue-500 text-white px-3 py-1 rounded font-bold text-sm">1</div>
                                        <div>
                                            <strong className="text-blue-600 dark:text-blue-400">Je vois que...</strong>
                                            <p className="text-sm mt-1">J'extrais l'information précise du document (chiffres à l'appui). C'est le constat.</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                                        <div className="bg-orange-500 text-white px-3 py-1 rounded font-bold text-sm">2</div>
                                        <div>
                                            <strong className="text-orange-600 dark:text-orange-400">Or je sais que...</strong>
                                            <p className="text-sm mt-1">Je cite ma connaissance de cours (définition, principe biologique).</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                                        <div className="bg-green-500 text-white px-3 py-1 rounded font-bold text-sm">3</div>
                                        <div>
                                            <strong className="text-green-600 dark:text-green-400">J'en conclus que...</strong>
                                            <p className="text-sm mt-1">Je fais la synthèse "Donnée + Connaissance" pour répondre à la question posée.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
