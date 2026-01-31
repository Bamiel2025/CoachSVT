'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ZoomIn, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface DocumentViewerProps {
    pages: string[];
    initialPage?: number;
}

export const DocumentViewer: React.FC<DocumentViewerProps> = ({ pages, initialPage = 0 }) => {
    const [currentPage, setCurrentPage] = useState(initialPage);
    const [isZoomed, setIsZoomed] = useState(false);
    const [scale, setScale] = useState(1);

    if (!pages || pages.length === 0) return null;

    const handleNext = () => { setCurrentPage((prev) => (prev + 1) % pages.length); setScale(1); };
    const handlePrev = () => { setCurrentPage((prev) => (prev - 1 + pages.length) % pages.length); setScale(1); };

    const zoomIn = () => setScale(prev => Math.min(prev + 0.5, 4));
    const zoomOut = () => setScale(prev => Math.max(prev - 0.5, 1));
    const resetZoom = () => setScale(1);

    return (
        <div className="space-y-4 h-full flex flex-col">
            {/* Viewer Main Frame */}
            <div className="relative group rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 flex-1 shadow-inner flex items-center justify-center cursor-grab active:cursor-grabbing">
                <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                    <motion.img
                        drag={scale > 1}
                        dragConstraints={{ left: -1500, right: 1500, top: -1500, bottom: 1500 }}
                        dragElastic={0.1}
                        animate={{ scale }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        src={pages[currentPage]}
                        alt={`Page ${currentPage + 1}`}
                        className="max-w-[95%] max-h-[95%] object-contain pointer-events-auto select-none transition-shadow"
                        style={{ boxShadow: scale > 1 ? '0 20px 50px rgba(0,0,0,0.4)' : 'none' }}
                    />
                </div>

                {/* Navigation Arrows (Always Visible) */}
                <button
                    onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                    className="absolute left-2 top-1/2 -translate-y-1/2 p-3 bg-white/90 dark:bg-slate-800/90 rounded-full shadow-lg border border-slate-200 dark:border-slate-700 z-20 hover:scale-110 active:scale-95 transition-all text-blue-600"
                    title="Page précédente"
                >
                    <ChevronLeft size={24} strokeWidth={2.5} />
                </button>

                <button
                    onClick={(e) => { e.stopPropagation(); handleNext(); }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-3 bg-white/90 dark:bg-slate-800/90 rounded-full shadow-lg border border-slate-200 dark:border-slate-700 z-20 hover:scale-110 active:scale-95 transition-all text-blue-600"
                    title="Page suivante"
                >
                    <ChevronRight size={24} strokeWidth={2.5} />
                </button>

                {/* Zoom Controls Overlay */}
                <div className="absolute top-2 right-2 flex flex-col gap-1.5 z-30">
                    <button onClick={zoomIn} className="p-2 bg-white/95 dark:bg-slate-800/95 rounded-lg shadow-md border border-slate-200 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-700 transition-colors">
                        <ZoomIn size={20} className="text-blue-500" />
                    </button>
                    <button onClick={zoomOut} className="p-2 bg-white/95 dark:bg-slate-800/95 rounded-lg shadow-md border border-slate-200 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-700 transition-colors">
                        <X size={20} className="text-slate-400 rotate-45" />
                    </button>
                    <button onClick={resetZoom} className="px-2 py-0.5 bg-blue-600 text-white text-[9px] font-black rounded shadow-md hover:bg-blue-500 transition-colors uppercase">
                        Reset
                    </button>
                </div>

                {/* Bottom Info Bar (Reduced) */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-slate-900/95 backdrop-blur-md px-4 py-1.5 rounded-full text-white shadow-xl z-20 border border-white/10 scale-90 md:scale-100">
                    <span className="text-sm font-black tabular-nums">{currentPage + 1} / {pages.length}</span>
                    <div className="w-px h-4 bg-white/20" />
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-tighter">
                        {scale > 1 ? "Glisser" : "Zoom +"}
                    </span>
                </div>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-800">
                {pages.map((page, i) => (
                    <button
                        key={i}
                        onClick={() => { setCurrentPage(i); setScale(1); }}
                        className={`flex-shrink-0 w-16 h-20 rounded-md border-2 overflow-hidden transition-all ${i === currentPage ? 'border-blue-500 ring-2 ring-blue-500/20' : 'border-transparent opacity-60 hover:opacity-100'
                            }`}
                    >
                        <img src={page} alt="" className="w-full h-full object-cover" />
                    </button>
                ))}
            </div>

            {/* Zoom Modal */}
            <AnimatePresence>
                {isZoomed && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black/95 flex flex-col items-center justify-center p-4 md:p-8"
                        onClick={() => setIsZoomed(false)}
                    >
                        <button
                            className="absolute top-6 right-6 text-white hover:text-red-500 transition-colors p-2 bg-white/10 rounded-full backdrop-blur-md"
                            onClick={() => setIsZoomed(false)}
                        >
                            <X size={24} />
                        </button>
                        <div className="relative w-full h-full flex items-center justify-center pointer-events-none">
                            <motion.img
                                initial={{ scale: 0.9, y: 20 }}
                                animate={{ scale: 1, y: 0 }}
                                exit={{ scale: 0.9, y: 20 }}
                                src={pages[currentPage]}
                                alt=""
                                className="max-w-full max-h-full object-contain shadow-2xl pointer-events-auto"
                                onClick={(e) => e.stopPropagation()}
                            />

                            {/* Modal Navigation */}
                            <button
                                onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                                className="absolute left-4 p-4 text-white hover:bg-white/10 rounded-full transition-all pointer-events-auto"
                            >
                                <ChevronLeft size={48} />
                            </button>
                            <button
                                onClick={(e) => { e.stopPropagation(); handleNext(); }}
                                className="absolute right-4 p-4 text-white hover:bg-white/10 rounded-full transition-all pointer-events-auto"
                            >
                                <ChevronRight size={48} />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
