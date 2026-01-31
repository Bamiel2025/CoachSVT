'use client';

import React, { useCallback, useState } from 'react';
import { UploadCloud, FileType, CheckCircle, Loader2 } from 'lucide-react';
import { clsx } from 'clsx';

interface PdfUploaderProps {
    onFileSelect: (file: File) => void;
    isProcessing?: boolean;
}

export const PdfUploader: React.FC<PdfUploaderProps> = ({ onFileSelect, isProcessing }) => {
    const [isDragOver, setIsDragOver] = useState(false);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const file = e.dataTransfer.files[0];
            if (file.type === 'application/pdf') {
                setSelectedFile(file);
                onFileSelect(file);
            } else {
                alert("Veuillez déposer un fichier PDF.");
            }
        }
    }, [onFileSelect]);

    const handleDisplay = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setSelectedFile(file);
            onFileSelect(file);
        }
    };

    return (
        <div
            className={clsx(
                "relative border-2 border-dashed rounded-xl p-8 transition-all duration-300 text-center cursor-pointer",
                isDragOver ? "border-blue-500 bg-blue-50/10" : "border-slate-300 dark:border-slate-700 hover:border-blue-400",
                isProcessing && "opacity-50 pointer-events-none"
            )}
            onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
            onDragLeave={() => setIsDragOver(false)}
            onDrop={handleDrop}
            onClick={() => document.getElementById('file-input')?.click()}
        >
            <input
                type="file"
                id="file-input"
                accept="application/pdf"
                className="hidden"
                onChange={handleDisplay}
            />

            <div className="flex flex-col items-center gap-4">
                <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-full">
                    {isProcessing ? (
                        <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
                    ) : selectedFile ? (
                        <CheckCircle className="w-8 h-8 text-green-500" />
                    ) : (
                        <UploadCloud className="w-8 h-8 text-slate-500" />
                    )}
                </div>

                <div>
                    <h3 className="font-semibold text-lg text-slate-800 dark:text-white">
                        {isProcessing ? "Analyse en cours..." : selectedFile ? selectedFile.name : "Importer une Annale (PDF)"}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                        {selectedFile ? "Prêt pour l'extraction" : "Faites glisser un fichier ou cliquez pour parcourir"}
                    </p>
                </div>
            </div>
        </div>
    );
};
