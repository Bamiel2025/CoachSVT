'use server';

interface EvaluationResult {
  isCorrect: boolean;
  feedback: string;
  score: number; // 0 to 5 stars or points
  currentLevel: 1 | 2 | 3 | 4;
  modelAnswer?: string; // Rédaction de référence
  rubric: {
    n1: string;
    n2: string;
    n3: string;
    n4: string;
  };
}

export async function evaluateAnswer(
  question: string,
  answerKey: string,
  studentAnswer: string,
  attempt: number,
  metadata?: {
    methodology?: { type: string, description: string }[];
    points?: number | string;
    competences?: string[];
    rubricLevels?: {
      n1?: string;
      n2?: string;
      n3?: string;
      n4: string;
    };
  }
): Promise<EvaluationResult> {
  const apiKey = process.env.MISTRAL_API_KEY;
  if (!apiKey) {
    throw new Error("Mistral API Key missing in environment variables (MISTRAL_API_KEY)");
  }

  const methodologyText = metadata?.methodology
    ? `\nMÉTHODOLOGIE OFFICIELLE À VALORISER :\n${metadata.methodology.map(m => `- ${m.type} : ${m.description}`).join('\n')}`
    : '';

  const competencesText = metadata?.competences
    ? `\nCOMPÉTENCES CIBLÉES : ${metadata.competences.join(', ')}`
    : '';

  const pointsText = metadata?.points ? `\nBARÈME : ${metadata.points}` : '';

  const rubricPrompt = metadata?.rubricLevels
    ? `
    IMPORTANT - GRILLE DE CORRECTION OFFICIELLE (À UTILISER IMPÉRATIVEMENT) :
    - Niveau 1 (Insuffisant) : ${metadata.rubricLevels.n1 || "Aucune saisie de données ou réponse fausse."}
    - Niveau 2 (Fragile) : ${metadata.rubricLevels.n2 || "Données identifiées mais non exploitées."}
    - Niveau 3 (Satisfaisant) : ${metadata.rubricLevels.n3 || "Données saisies ET interprétées (valeurs présentes) MAIS lien logique ou conclusion incomplets."}
    - Niveau 4 (Très bonne maîtrise/Excellence) : ${metadata.rubricLevels.n4}
    `
    : `
    STRUCTURE DE LA GRILLE TYPE (MODÈLE DNB) :
    - Niveau 1 (Insuffisant) : Réponse fausse ou hors-sujet.
    - Niveau 2 (Fragile) : Début de réponse correcte mais incomplète.
    - Niveau 3 (Satisfaisant) : Réponse correcte mais manque de précision ou de structure (si consigne complexe).
    - Niveau 4 (Très bonne maîtrise) : Réponse complète et exacte (et structurée si consigne complexe conforme à la nuance ci-dessous).
    `;

  const prompt = `
    Tu es un expert pédagogique SVT (Sciences de la Vie et de la Terre), bienveillant et exigeant, pour le niveau 3ème. 

    MISSION : 
    1. Générer une grille de correction DNB en 4 niveaux spécifique à la question (ou utiliser la grille officielle fournie).
    2. Évaluer la réponse de l'élève.
    3. Produire une "Rédaction de référence" exemplaire.

    CONTEXTE :
    - Question : "${question}"
    - Corrigé type : "${answerKey}"${pointsText}${competencesText}
    - Réponse de l'élève : "${studentAnswer}"
    - Tentative n° : ${attempt} (sur 3 possibles)${methodologyText}

    ${rubricPrompt}
    
    IMPORTANT - NUANCE DE CORRECTION PAR TYPE DE CONSIGNE :
    1. Consignes SIMPLES ("Indiquer", "Donner", "Préciser", "Citer", "Recopier", "Identifier", "Nommer") : 
       - Une réponse correcte et concise (le fait ou la valeur seule) est SUFFISANTE pour le Niveau 4.
       - NE JAMAIS exiger de justification, d'argumentation ou de structure complexe pour ces verbes, MÊME SI la grille détaillée semble l'indiquer.
       - Si l'élève a donné l'information correcte, il a 4/4.
    2. Consignes COMPLEXES ("Expliquer", "Justifier", "Comparer", "Déterminer", "Montrer", "Décrire") : 
       - La structure complète "Données -> Lien logique -> Conclusion" est EXIGÉE pour atteindre le Niveau 4.
    
    CONSIGNES DE RÉPONSE :
    - **feedback** : Identifie le niveau et guide l'élève vers le palier suivant. Sois encourageant.
    - **isCorrect** : True si le Niveau 4 est atteint selon la règle ci-dessus.
    - **modelAnswer** : Rédige TOUJOURS une réponse exemplaire (Niveau 4). Pour une consigne simple, une phrase courte suffit. Pour une consigne complexe, utilise "Données -> Lien logique -> Conclusion".

    Format de sortie : JSON pur uniquement.
    {
      "isCorrect": boolean, 
      "currentLevel": 1 | 2 | 3 | 4,
      "feedback": "...",
      "modelAnswer": "La rédaction de référence complète",
      "rubric": { "n1": "...", "n2": "...", "n3": "...", "n4": "..." },
      "score": number // 1 à 5
    }
  `;

  try {
    const response = await fetch('https://api.mistral.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "mistral-small-latest",
        messages: [
          { role: "system", content: "Tu es un expert SVT qui répond uniquement en JSON." },
          { role: "user", content: prompt }
        ],
        response_format: { type: "json_object" }
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Erreur API Mistral");
    }

    const data = await response.json();
    const text = data.choices[0].message.content;
    return JSON.parse(text) as EvaluationResult;

  } catch (e: any) {
    console.error("Coach Mistral Error", e);
    let feedback = "Erreur de connexion au Coach Mistral. L'API est peut-être saturée.";

    if (e.message?.includes('429')) {
      feedback = "⚠️ Quota Mistral épuisé. Attends un instant.";
    }

    return {
      isCorrect: false,
      feedback,
      score: 0,
      currentLevel: 1,
      rubric: {
        n1: "Erreur de chargement",
        n2: "Erreur de chargement",
        n3: "Erreur de chargement",
        n4: "Erreur de chargement"
      }
    };
  }
}
