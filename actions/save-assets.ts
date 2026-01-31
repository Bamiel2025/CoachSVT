'use server';

import fs from 'fs/promises';
import path from 'path';

export async function saveExtractedImage(base64Data: string, fileName: string): Promise<string> {
    try {
        // Remove header if present
        const data = base64Data.includes(',') ? base64Data.split(',')[1] : base64Data;
        const buffer = Buffer.from(data, 'base64');

        const publicDir = path.join(process.cwd(), 'public', 'documents');

        // Ensure directory exists
        await fs.mkdir(publicDir, { recursive: true });

        const filePath = path.join(publicDir, fileName);
        await fs.writeFile(filePath, buffer);

        // Return public relative path
        return `/documents/${fileName}`;
    } catch (error) {
        console.error("Error saving image:", error);
        throw new Error("Impossible de sauvegarder l'image sur le serveur.");
    }
}
