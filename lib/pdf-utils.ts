import * as pdfjsLib from 'pdfjs-dist';
import { TextItem } from 'pdfjs-dist/types/src/display/api';

// Set worker source to CDN to avoid webpack issues in Next.js
// using unpkg for the version that matches the installed pdfjs-dist
// In a production app, copying the worker file to /public is better.
pdfjsLib.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

export interface PdfPageImage {
    pageNumber: number;
    dataUrl: string; // base64 image
    text: string; // extracted text content for fallback/indexing
}

export const convertPdfToImages = async (file: File): Promise<PdfPageImage[]> => {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const pageCount = pdf.numPages;
    const pages: PdfPageImage[] = [];

    for (let i = 1; i <= pageCount; i++) {
        const page = await pdf.getPage(i);

        // Scale for better resolution (Gemini Vision needs good quality)
        const viewport = page.getViewport({ scale: 2.0 });

        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');

        if (!context) continue;

        canvas.height = viewport.height;
        canvas.width = viewport.width;

        await page.render({
            canvasContext: context,
            viewport: viewport,
        }).promise;

        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);

        // Extract text as well for hybrid search later if needed
        const textContent = await page.getTextContent();
        const text = textContent.items
            .map((item) => (item as TextItem).str)
            .join(' ');

        pages.push({
            pageNumber: i,
            dataUrl,
            text,
        });
    }

    return pages;
};
