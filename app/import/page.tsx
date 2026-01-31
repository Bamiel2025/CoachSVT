'use client';

import dynamic from 'next/dynamic';
import React from 'react';
import { Loader2 } from 'lucide-react';

// Import dynamique avec SSR désactivé pour éviter l'erreur "DOMMatrix is not defined"
// car 'pdfjs-dist' utilise des APIs navigateur lors de l'initialisation.
const ImportClient = dynamic(() => import('./ImportClient'), {
    ssr: false,
    loading: () => (
        <div className="flex flex-col items-center justify-center min-h-[50vh] text-slate-500 gap-4">
            <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
            <p>Chargement du module d'import PDF...</p>
        </div>
    )
});

export default function Page() {
    return <ImportClient />;
}
