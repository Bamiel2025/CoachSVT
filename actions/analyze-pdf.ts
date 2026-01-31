'use server';

import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export interface QuizData {
  theme: string;
  documents: {
    type: string;
    description: string;
  }[];
  mcqs: {
    question: string;
    options: string[];
    correctAnswer: number; // index 0-3
    explanation: string;
  }[];
  editorial: {
    question: string;
    answerKey: string;
    gradingScale: string; // e.g., "0.5 pt for identifying X..."
  }[];
  allPages?: string[];
}

export async function analyzePageContent(base64Image: string): Promise<QuizData> {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error('Gemini API Key is missing');
  }

  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

  // Clean base64 string if it contains metadata prefix
  const base64Data = base64Image.split(',')[1] || base64Image;

  const prompt = `
    Tu es un expert professeur de SVT (Sciences de la Vie et de la Terre) niveau collège (3ème).
    Analyse cette page d'annales du Brevet.
    
    Tâche :
    1. Identifie le **thème principal** (ex: Le vivant et son évolution, Le corps humain et la santé, La planète Terre...).
    2. Identifie les **documents visuels** (graphiques, tableaux, schémas) présents.
    3. Génère ou Extrais **3 QCM (Questions à Choix Multiples)** basés sur les documents et le texte. Ils doivent tester la compréhension et les connaissances.
    4. Génère ou Extrais **2 Questions de Rédaction (Questions ouvertes)** qui nécessitent d'analyser les documents.
       - Pour chaque question de rédaction, fournis une **correction type** et un **barème de notation** précis (ex: "0.5 point pour la saisie de données, 1 point pour l'interprétation").

    Format de sortie JSON attendu (ne mets pas de markdown, juste le JSON pur) :
    {
      "theme": "Thème identifié",
      "documents": [
        { "type": "graphique/tableau/texte", "description": "Description succinte du document" }
      ],
      "mcqs": [
        { 
          "question": "Intitulé de la question", 
          "options": ["A", "B", "C", "D"], 
          "correctAnswer": 0,
          "explanation": "Pourquoi c'est la bonne réponse"
        }
      ],
      "editorial": [
        {
          "question": "Intitulé de la question ouverte",
          "answerKey": "Éléments de réponse attendus",
          "gradingScale": "Détails du barème"
        }
      ]
    }
  `;

  try {
    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          data: base64Data,
          mimeType: 'image/jpeg',
        },
      },
    ]);

    const response = await result.response;
    const text = response.text();

    // Cleanup markdown code blocks if present
    const cleanedText = text.replace(/```json/g, '').replace(/```/g, '').trim();

    return JSON.parse(cleanedText) as QuizData;
  } catch (error: any) {
    console.error("Gemini Analysis Error:", error);

    let message = "Une erreur est survenue lors de l'analyse.";
    if (error.message?.includes('429')) {
      message = "Quota épuisé ou trop de requêtes. Réessaye dans une minute.";
    } else if (error.message?.includes('403')) {
      message = "Clé API invalide ou accès refusé.";
    } else if (error.message?.includes('404')) {
      message = "Modèle IA introuvable. Vérifie la configuration du modèle.";
    }

    throw new Error(message);
  }
}
