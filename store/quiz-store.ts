import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { QuizData } from '@/actions/analyze-pdf';

export interface QuestionBankItem extends QuizData {
    id: string;
    sourceFile: string;
    sourcePage: number;
    pageImage: string;
    allPages: string[];
    methodology?: {
        type: string;
        description: string;
        questions_concernees: string[];
    }[];
    editorial: (QuizData['editorial'][0] & {
        docRef?: string;
        targetPage?: number;
        points?: number | string;
        competences?: string[];
        questionNumber?: string | number;
        rubricLevels?: {
            n1?: string;
            n2?: string;
            n3?: string;
            n4: string;
        };
    })[];
}

const PRELOADED_DATA: QuestionBankItem[] = [
    {
        "id": "1",
        "sourceFile": "21-GENSCMEAG3.pdf",
        "sourcePage": 1,
        "pageImage": "/documents/21_genscmeag3_pdf_p1.jpg",
        "allPages": [
            "/documents/21_genscmeag3_pdf_p1.jpg",
            "/documents/21_genscmeag3_pdf_p2.jpg",
            "/documents/21_genscmeag3_pdf_p3.jpg",
            "/documents/21_genscmeag3_pdf_p4.jpg"
        ],
        "theme": "Un tremblement de Terre en Méditerranée",
        "methodology": [
            {
                "type": "ÉTUDE DE PLUSIEURS DOCUMENTS",
                "description": "Extraire, mettre en lien ('j’en déduis que'), conclure ('j’en conclus que').",
                "questions_concernees": ["1"]
            },
            {
                "type": "COMPARER DES ÉLÉMENTS",
                "description": "Utiliser des mots comparatifs ('plus que').",
                "questions_concernees": ["1"]
            },
            {
                "type": "LIRE UN GRAPHIQUE",
                "description": "Lire les valeurs précisément avec unité (amplitude, heure).",
                "questions_concernees": ["2"]
            },
            {
                "type": "RÉALISER UN SCHÉMA",
                "description": "Dessins essentiels (contours), légendes alignées, traits à la règle, titre souligné, cadre.",
                "questions_concernees": ["3"]
            },
            {
                "type": "RÉALISER UN TABLEAU",
                "description": "Au moins deux colonnes et deux lignes, en-têtes, titre souligné, tableau fermé.",
                "questions_concernees": ["4"]
            }
        ],
        "documents": [{ "type": "texte", "description": "Étude d'un séisme survenu en Méditerranée en 2011" }],
        "mcqs": [
            { "question": "Qu'est-ce que l'épicentre d'un séisme ?", "options": ["Le lieu de rupture en profondeur", "Le point en surface où l'intensité est maximale", "L'instrument qui mesure les ondes", "La durée de la secousse"], "correctAnswer": 1, "explanation": "L'épicentre est le point à la surface de la Terre situé à la verticale du foyer." },
            { "question": "Quel instrument enregistre les ondes sismiques ?", "options": ["Un thermomètre", "Un baromètre", "Un sismographe", "Un hygromètre"], "correctAnswer": 2, "explanation": "Le sismographe (ou sismomètre) enregistre les vibrations du sol." },
            { "question": "Comment appelle-t-on le lieu de rupture des roches en profondeur ?", "options": ["L'épicentre", "Le foyer (ou hypocentre)", "La faille", "Le cratère"], "correctAnswer": 1, "explanation": "Le foyer est le point de départ de la rupture des roches." },
            { "question": "Comment l'intensité d'un séisme évolue-t-elle quand on s'éloigne de l'épicentre ?", "options": ["Elle augmente", "Elle diminue", "Elle reste stable", "Elle disparaît instantanément"], "correctAnswer": 1, "explanation": "L'énergie se dissipe, donc les dégâts (intensité) diminuent avec la distance." },
            { "question": "Quel type d'échelle mesure la magnitude (énergie) d'un séisme ?", "options": ["L'échelle de Richter", "L'échelle Celsius", "L'échelle de Beaufort", "L'échelle MSK"], "correctAnswer": 0, "explanation": "L'échelle de Richter mesure la magnitude, alors que l'échelle MSK ou EMS-98 mesure l'intensité (dégâts)." }
        ],
        "editorial": [
            {
                "questionNumber": "1",
                "question": "À l’aide des informations des documents 1a, 1b et 1c, décrire comment varie l’intensité du séisme ressenti le 07 juillet 2011 en fonction de la distance à l’épicentre.",
                "answerKey": "L'intensité diminue quand la distance augmente. À 10km l'intensité est de VIII, à 50km elle tombe à V.",
                "gradingScale": "7 points",
                "points": 7,
                "competences": ["Étude de plusieurs documents", "Comparer des éléments"],
                "docRef": "Documents 1a, 1b, 1c",
                "targetPage": 1
            },
            {
                "questionNumber": "2",
                "question": "À l’aide des deux sismogrammes du document 2b, recopier sur votre copie pour chaque proposition la réponse qui convient.",
                "answerKey": "Les ondes arrivent d'abord à Corte puis à Marseille. L'amplitude est plus forte à Corte car plus proche.",
                "gradingScale": "8 points",
                "points": 8,
                "competences": ["Lire un graphique (sismogramme)", "Comparaison"],
                "docRef": "Document 2b",
                "targetPage": 2
            },
            {
                "questionNumber": "3",
                "question": "À l’aide du matériel mis à disposition dans le document 3, proposer une expérience permettant de vérifier que l’amplitude des ondes sismiques s’atténue en fonction de la distance parcourue et préciser les résultats attendus.",
                "answerKey": "Modélisation avec une cuve à eau ou un ressort. Frapper un point et mesurer la hauteur de la vague à différentes distances.",
                "gradingScale": "7 points",
                "points": 7,
                "competences": ["Réaliser un schéma", "Modélisation", "Critique de modèle"],
                "docRef": "Illustration de cours",
                "targetPage": 3
            },
            {
                "questionNumber": "4",
                "question": "Le modèle proposé n'est pas la réalité, il est donc critiquable : associer chaque élément du modèle à un élément de la réalité et formuler deux critiques de ce modèle.",
                "answerKey": "Le ressort représente le sol. La main représente la contrainte. Critique : le sol n'est pas homogène, le ressort est unidimensionnel.",
                "gradingScale": "3 points",
                "points": 3,
                "competences": ["Réaliser un tableau", "Esprit critique"],
                "docRef": "Modélisation spring",
                "targetPage": 3
            }
        ]
    },
    {
        "id": "2",
        "sourceFile": "2021_DNB_Asie.pdf",
        "sourcePage": 1,
        "pageImage": "/documents/2021_dnb_asie_pdf_p1.jpg",
        "allPages": [
            "/documents/2021_dnb_asie_pdf_p1.jpg",
            "/documents/2021_dnb_asie_pdf_p2.jpg",
            "/documents/2021_dnb_asie_pdf_p3.jpg"
        ],
        "theme": "Trop de sel dans le sol sénégalais",
        "methodology": [
            {
                "type": "ÉTUDE DE PLUSIEURS DOCUMENTS",
                "description": "Extraire des informations de chaque document ('je vois dans le document... que'), mettre en lien ces informations ('j'en déduis que') et formuler une réponse claire ('j'en conclus que').",
                "questions_concernees": ["2a", "3", "4"]
            },
            {
                "type": "COMPARER DES ÉLÉMENTS",
                "description": "Utiliser des mots comparatifs ('alors que', 'plus que') et justifier en qualifiant ce qu'on observe.",
                "questions_concernees": ["2a", "3"]
            },
            {
                "type": "FORMULER UNE HYPOTHÈSE",
                "description": "Commencer par 'je suppose que...' en s'inspirant des mots de la question.",
                "questions_concernees": ["2b"]
            }
        ],
        "documents": [{ "type": "texte", "description": "Analyse de la salinisation des sols au Sénégal" }],
        "mcqs": [
            { "question": "Quel est l'effet principal d'une forte concentration de sel sur les plantes ?", "options": ["Elle favorise la croissance", "Elle bloque l'absorption de l'eau (osmose)", "Elle change la couleur des fleurs", "Elle attire les insectes"], "correctAnswer": 1, "explanation": "Le sel dans le sol empêche les racines de puiser l'eau correctement." },
            { "question": "Qu'est-ce que la salinisation des sols ?", "options": ["L'ajout d'engrais", "L'accumulation de sels minéraux dans le sol", "La fonte des glaces", "L'érosion par le vent"], "correctAnswer": 1, "explanation": "C'est l'excès de sel qui rend souvent les terres infertiles." },
            { "question": "Quel type d'climat favorise la remontée du sel par évaporation ?", "options": ["Climat froid et humide", "Climat chaud et sec", "Climat tempéré", "Climat polaire"], "correctAnswer": 1, "explanation": "La chaleur provoque l'évaporation de l'eau, laissant le sel en surface." },
            { "question": "Comment appelle-t-on les plantes capables de supporter le sel ?", "options": ["Les hydrophytes", "Les halophytes", "Les xérophytes", "Les épiphytes"], "correctAnswer": 1, "explanation": "Les halophytes sont des plantes adaptées aux milieux salés comme la mangrove." },
            { "question": "Quelle action humaine peut aggraver la salinisation ?", "options": ["Le reboisement", "L'irrigation excessive avec de l'eau chargée en sel", "Le compostage", "La culture bio"], "correctAnswer": 1, "explanation": "L'irrigation mal maîtrisée peut faire remonter les sels profonds." }
        ],
        "editorial": [
            {
                "questionNumber": "1",
                "question": "En s'appuyant sur les données du document 1, préciser les zones géographiques du Sénégal où sont localisés les sols affectés par le sel.",
                "answerKey": "Les zones sont principalement situées le long du littoral et dans les deltas (Sine-Saloum).",
                "gradingScale": "3 points",
                "points": 3,
                "competences": ["Étude de document", "Localisation sur une carte"],
                "docRef": "Document 1",
                "targetPage": 0
            },
            {
                "questionNumber": "2a",
                "question": "Décrire les paysages observés dans le document 2 et proposer une explication à la présence de croûte de sel dans certaines zones du delta du Sine-Saloum.",
                "answerKey": "Paysage blanc, désertique. Le sel remonte par capillarité à cause de l'évaporation intense.",
                "gradingScale": "4 points",
                "points": 4,
                "competences": ["Étude de plusieurs documents", "Comparer des éléments"],
                "docRef": "Document 2",
                "targetPage": 1
            },
            {
                "questionNumber": "2b",
                "question": "Proposer une hypothèse pour expliquer la différence de végétation entre le paysage a et le paysage b.",
                "answerKey": "Le paysage 'a' possède un sol moins salé ou bénéficie d'un apport d'eau douce.",
                "gradingScale": "4 points",
                "points": 4,
                "competences": ["Formuler une hypothèse"],
                "docRef": "Documents 2a et 2b",
                "targetPage": 1
            },
            {
                "questionNumber": "3",
                "question": "À l'aide du document 3, comparer les résultats des deux cultures de riz et conclure sur l'effet du sel sur les plantes.",
                "answerKey": "Le riz cultivé sans sel est haut et vert, celui avec sel est chétif. Le sel inhibe la croissance.",
                "gradingScale": "6 points",
                "points": 6,
                "competences": ["Étude de plusieurs documents", "Comparer des éléments"],
                "docRef": "Document 3",
                "targetPage": 2
            },
            {
                "questionNumber": "4",
                "question": "Exploiter le document 4 afin d'expliquer comment l'Homme peut résoudre le problème soulevé par l'excès de sel dans les sols sénégalais.",
                "answerKey": "Utilisation de digues anti-sel et dessalement par le drainage (lessivage des sols).",
                "gradingScale": "8 points",
                "points": 8,
                "competences": ["Étude de plusieurs documents", "Exploitation de données chiffrées"],
                "docRef": "Document 4",
                "targetPage": 2
            }
        ]
    },
    {
        "id": "3",
        "sourceFile": "2021_DNB_USA.pdf",
        "sourcePage": 1,
        "pageImage": "/documents/2021_dnb_usa_pdf_p1.jpg",
        "allPages": [
            "/documents/2021_dnb_usa_pdf_p1.jpg",
            "/documents/2021_dnb_usa_pdf_p2.jpg",
            "/documents/2021_dnb_usa_pdf_p3.jpg"
        ],
        "theme": "Madame X et l'infertilité (PMA)",
        "methodology": [
            {
                "type": "DÉCRIRE UN GRAPHIQUE",
                "description": "Construire une phrase avec sujet (axe ordonnées), verbe (augmente/diminue/stagne) et complément (valeurs chiffrées précises avec unité, évolution qualitative).",
                "questions_concernees": ["1"]
            },
            {
                "type": "ÉTUDE DE PLUSIEURS DOCUMENTS",
                "description": "Extraire des informations ('d’après le document... je vois que'), les mettre en lien ('j’en déduis que') et conclure ('j’en conclus que').",
                "questions_concernees": ["4"]
            }
        ],
        "documents": [{ "type": "texte", "description": "Étude de cas d'un couple infertile (PMA)" }],
        "mcqs": [
            { "question": "Où a lieu la fécondation naturelle chez la femme ?", "options": ["Dans l'utérus", "Dans les ovaires", "Dans les trompes de Fallope", "Dans le vagin"], "correctAnswer": 2, "explanation": "La rencontre entre l'ovule et le spermatozoïde se fait normalement dans le tiers supérieur des trompes." },
            { "question": "Qu'est-ce qu'une FIV (Fécondation In Vitro) ?", "options": ["Un médicament pour ovuler", "Une fécondation réalisée en laboratoire", "Une opération des trompes", "Un test de grossesse"], "correctAnswer": 1, "explanation": "In Vitro signifie 'dans le verre', donc hors du corps." },
            { "question": "Quelle hormone déclenche l'ovulation ?", "options": ["L'insuline", "L'adrénaline", "Le pic de LH", "La mélatonine"], "correctAnswer": 2, "explanation": "L'hormone lutéinisante (LH) provoque l'expulsion de l'ovule par l'ovaire." },
            { "question": "Combien de temps l'ovule survit-il environ après l'ovulation ?", "options": ["1 heure", "24 à 48 heures", "7 jours", "1 mois"], "correctAnswer": 1, "explanation": "La fenêtre de fécondité est courte, l'ovule meurt s'il n'est pas fécondé sous 2 jours." },
            { "question": "Qu'est-ce qu'une insémination artificielle ?", "options": ["On implante un embryon", "On dépose les spermatozoïdes directement dans l'utérus", "On bloque les règles", "On change les gènes"], "correctAnswer": 1, "explanation": "L'insémination consiste à aider les spermatozoïdes à atteindre l'utérus." }
        ],
        "editorial": [
            {
                "questionNumber": "1",
                "question": "[ENTRAÎNEMENT GRAPHIQUE] En utilisant des données chiffrées significatives, décrire l'évolution du taux de fertilité féminin en fonction de l'âge et déterminer le taux de fertilité de Madame X.",
                "answerKey": "D'après le graphique du document 1, on constate qu'à 42 ans (l'âge de Madame X), le taux de fertilité est d'environ 17% par cycle. Ce taux diminue ensuite régulièrement pour passer sous la barre des 5% à partir de 45 ans. On en déduit que les chances de grossesse naturelle sont faibles à cet âge.",
                "gradingScale": "6 points",
                "points": 6,
                "competences": ["Décrire un graphique", "Exploitation de données"],
                "docRef": "Document 1",
                "targetPage": 0,
                "rubricLevels": {
                    "n1": "L'élève cite des données fausses ou n'en cite aucune.",
                    "n2": "L'élève identifie l'évolution globale mais sans chiffres ou sans unités.",
                    "n3": "L'élève cite des valeurs avec unités mais ne fait pas le lien avec l'âge de Mme X.",
                    "n4": "L'élève fait un lien exact, cite les données chiffrées et les unités pour chaque axe (Âge : 42 ans, Fertilité : ~17%)."
                }
            },
            {
                "questionNumber": "2",
                "question": "À l’aide du document 2 et de vos connaissances, expliquer l’origine de l’infertilité de Madame X.",
                "answerKey": "L'hystérosalpingographie montre que les trompes de Fallope sont bouchées. Cela empêche la rencontre entre les spermatozoïdes et l'ovocyte, rendant la fécondation impossible.",
                "gradingScale": "6 points",
                "points": 6,
                "competences": ["Analyse d'imagerie médicale", "Mise en relation avec les connaissances"],
                "docRef": "Document 2",
                "targetPage": 1,
                "rubricLevels": {
                    "n1": "L'élève cite l'infertilité sans lien avec l'imagerie.",
                    "n2": "L'élève identifie les trompes sans préciser qu'elles sont bouchées.",
                    "n3": "L'élève voit que les trompes sont bouchées mais n'explique pas la conséquence sur la fécondation.",
                    "n4": "L'élève identifie l'obstruction des trompes (Doc 2) et conclut sur l'impossibilité de rencontre des gamètes."
                }
            },
            {
                "questionNumber": "3",
                "question": "D’après le document 3, cocher la bonne réponse pour chaque proposition concernant la PMA.",
                "answerKey": "La FIV permet de contourner les trompes bouchées. L'insémination nécessite des trompes fonctionnelles.",
                "gradingScale": "4 points",
                "points": 4,
                "competences": ["QCM", "Analyse de document"],
                "docRef": "Document 3",
                "targetPage": 2
            },
            {
                "questionNumber": "4",
                "question": "A l’aide des documents, proposer parmi les deux techniques de PMA, celle qui permettrait à Madame X d'avoir un enfant. Justifier votre raisonnement.",
                "answerKey": "La FIV (Fécondation In Vitro) est la technique adaptée car elle permet la rencontre des gamètes hors du corps, contournant ainsi l'obstacle des trompes obstruées visibles au Doc 2.",
                "gradingScale": "9 points",
                "points": 9,
                "competences": ["Étude de plusieurs documents", "Raisonnement", "Choix argumenté"],
                "docRef": "Synthèse Documents 1, 2, 3",
                "targetPage": 2,
                "rubricLevels": {
                    "n1": "Propose une technique sans justification valable.",
                    "n2": "Propose la FIV mais la justification est confuse ou incomplète.",
                    "n3": "Propose la FIV et justifie par l'obstruction des trompes (Doc 2).",
                    "n4": "Propose la FIV, justifie par l'obstruction des trompes ET explique pourquoi l'insémination artificielle est impossible (Doc 3)."
                }
            }
        ]
    },
    {
        "id": "4",
        "sourceFile": "dnb-amerique-nord-2019.pdf",
        "sourcePage": 1,
        "pageImage": "/documents/dnb_amerique_nord_2019_pdf_p1.jpg",
        "allPages": [
            "/documents/dnb_amerique_nord_2019_pdf_p1.jpg",
            "/documents/dnb_amerique_nord_2019_pdf_p2.jpg",
            "/documents/dnb_amerique_nord_2019_pdf_p3.jpg",
            "/documents/dnb_amerique_nord_2019_pdf_p4.jpg",
            "/documents/dnb_amerique_nord_2019_pdf_p5.jpg",
            "/documents/dnb_amerique_nord_2019_pdf_p6.jpg",
            "/documents/dnb_amerique_nord_2019_pdf_p7.jpg",
            "/documents/dnb_amerique_nord_2019_pdf_p8.jpg"
        ],
        "theme": "L'angine de Léa",
        "documents": [{ "type": "texte", "description": "Diagnostic d'une angine et antibiotiques" }],
        "mcqs": [
            { "question": "Contre quel type de micro-organisme les antibiotiques sont-ils efficaces ?", "options": ["Les virus", "Les bactéries uniquement", "Les champignons", "Tous les microbes"], "correctAnswer": 1, "explanation": "Les antibiotiques ne tuent pas les virus, seulement les bactéries." },
            { "question": "Qu'est-ce qu'un test de diagnostic rapide (TDR) pour l'angine ?", "options": ["Un test pour le sang", "Un frottis de la gorge pour détecter une bactérie", "Une radio des poumons", "Une analyse d'urine"], "correctAnswer": 1, "explanation": "Le TDR permet de savoir en quelques minutes si l'angine est due à un streptocoque." },
            { "question": "Pourquoi prescrire des antibiotiques pour une angine virale est-il inutile ?", "options": ["Parce que c'est trop cher", "Parce que le virus n'y est pas sensible", "Parce que ça donne faim", "Parce qu'on n'a pas soif"], "correctAnswer": 1, "explanation": "Les virus n'ont pas de paroi ou de métabolisme ciblé par les antibiotiques." },
            { "question": "Quel est le risque de prendre trop souvent des antibiotiques ?", "options": ["On devient géant", "L'antibiorésistance (les bactéries mutent et résistent)", "On ne peut plus dormir", "On change de voix"], "correctAnswer": 1, "explanation": "L'usage abusif crée des 'super-bactéries' difficiles à soigner." },
            { "question": "Qu'est-ce que l'inflammation des amygdales ?", "options": ["Leur disparition", "Leur gonflement et rougeur (réaction immunitaire)", "Leur transformation en os", "Un signe de bonne santé"], "correctAnswer": 1, "explanation": "L'angine se traduit par des amygdales rouges et douloureuses." }
        ],
        "editorial": [
            {
                "question": "À l'aide du document 1, déterminer l'origine de l'angine de Léa en justifiant.",
                "answerKey": "Le Test de Diagnostic Rapide (TDR) est négatif, ce qui signifie que Léa n'est pas infectée par un streptocoque. On en déduit que son angine est d'origine virale et non bactérienne.",
                "gradingScale": "6 points",
                "docRef": "Document 1 (TDR)",
                "targetPage": 0,
                "rubricLevels": {
                    "n1": "L'élève donne une réponse fausse ou sans justification.",
                    "n2": "L'élève identifie l'origine virale mais la justification est absente ou partielle.",
                    "n3": "L'élève cite le TDR négatif mais ne précise pas l'absence de streptocoque.",
                    "n4": "L'élève conclut à une origine virale en justifiant par le TDR négatif (absence de streptocoque/bactérie)."
                }
            },
            {
                "question": "À l’aide de l’ensemble des documents, reconstituer le raisonnement suivi par le médecin pour ne pas prescrire d'antibiotiques.",
                "answerKey": "Le médecin a écarté la piste bactérienne grâce au TDR. Sachant que les antibiotiques n'ont aucun effet sur les virus (confirmé par le document 2), il décide de ne pas en prescrire pour éviter l'antibiorésistance inutile.",
                "gradingScale": "9 points",
                "docRef": "Documents 1 et 2",
                "targetPage": 2,
                "rubricLevels": {
                    "n1": "L'élève ne donne qu'un seul argument (ex: le TDR).",
                    "n2": "L'élève donne deux arguments sans faire le lien logique.",
                    "n3": "L'élève explique que c'est viral et que les antibios sont inutiles, mais oublie l'enjeu de l'antibiorésistance.",
                    "n4": "L'élève reconstitue le raisonnement complet : TDR négatif -> Origine virale -> Virus insensibles -> Éviter l'antibiorésistance."
                }
            },
            {
                "question": "[ENTRAÎNEMENT GRAPHIQUE] En utilisant des données extraites uniquement du document 2, justifiez l'inutilité des antibiotiques dans le cas d'une angine virale.",
                "answerKey": "D'après le document 2, on voit qu'avec ou sans antibiotiques, la douleur disparaît au bout de 5 jours. Comme il n'y a pas d'accélération de la guérison, l'antibiotique est jugé inutile.",
                "gradingScale": "6 points",
                "docRef": "Document 2 (Courbes)",
                "targetPage": 1,
                "rubricLevels": {
                    "n1": "L'élève cite des données fausses ou n'en cite aucune.",
                    "n2": "L'élève mentionne que la douleur disparaît mais sans citer le temps (5 jours) ou sans unités.",
                    "n3": "L'élève compare les deux courbes et cite la valeur avec unité mais la conclusion est imprécise.",
                    "n4": "L'élève fait un lien exact, cite les données chiffrées et les unités pour chaque axe (Temps : 5 jours, Niveau de douleur)."
                }
            }
        ]
    },
    {
        "id": "5",
        "sourceFile": "Sciences_brevet_Washington_.pdf",
        "sourcePage": 1,
        "pageImage": "/documents/sciences_brevet_washington__pdf_p1.jpg",
        "allPages": [
            "/documents/sciences_brevet_washington__pdf_p1.jpg",
            "/documents/sciences_brevet_washington__pdf_p2.jpg",
            "/documents/sciences_brevet_washington__pdf_p3.jpg"
        ],
        "theme": "Préparer une population face à un risque de tsunami",
        "methodology": [
            {
                "type": "ÉTUDE DE PLUSIEURS DOCUMENTS",
                "description": "Extraire ('je vois dans le document... que'), mettre en lien ('j’en déduis que'), conclure ('j’en conclus que').",
                "questions_concernees": ["1", "2", "4b"]
            },
            {
                "type": "COMPARER DES ÉLÉMENTS",
                "description": "Utiliser des mots comparatifs ('plus que') et des valeurs chiffrées.",
                "questions_concernees": ["2"]
            }
        ],
        "documents": [{ "type": "texte", "description": "Risque sismique et de tsunami en Martinique" }],
        "mcqs": [
            { "question": "Quelle est la cause principale d'un tsunami ?", "options": ["Une grosse tempête", "Un séisme sous-marin", "La marée haute", "La pollution des océans"], "correctAnswer": 1, "explanation": "Le tsunami est provoqué par le déplacement brutal d'une masse d'eau (souvent un séisme)." },
            { "question": "Comment appelle-t-on le phénomène où une plaque plonge sous une autre ?", "options": ["La déduction", "La subduction", "L'obduction", "La conduction"], "correctAnswer": 1, "explanation": "C'est la subduction qui crée les séismes les plus puissants aux Antilles." },
            { "question": "Quelle est la vitesse approximative d'un tsunami en pleine mer ?", "options": ["10 km/h", "100 km/h", "Jusqu'à 800 km/h", "300 000 km/s"], "correctAnswer": 2, "explanation": "En eau profonde, un tsunami voyage aussi vite qu'un avion de ligne." },
            { "question": "Que se passe-t-il pour la vague quand elle approche des côtes ?", "options": ["Elle disparaît", "Sa hauteur augmente et sa vitesse diminue", "Elle devient bleue", "Elle refroidit"], "correctAnswer": 1, "explanation": "Le fond remonte, l'énergie se concentre : la vague ralentit mais gagne en hauteur." },
            { "question": "Quelle est la bonne réaction en cas d'alerte tsunami ?", "options": ["Aller voir la mer", "Rester chez soi en rez-de-chaussée", "Gagner les hauteurs (collines ou étages élevés)", "Prendre sa voiture"], "correctAnswer": 2, "explanation": "Il faut s'éloigner des côtes et monter le plus haut possible." }
        ],
        "editorial": [
            {
                "questionNumber": "1",
                "question": "A l’aide des documents 1 et 3, justifier que la Martinique soit une zone à risque concernant les tsunamis.", "answerKey": "La Martinique est située sur une zone de subduction active avec un historique de séismes.", "gradingScale": "4 points", "points": 4, "competences": ["Étude de plusieurs documents"], "docRef": "Documents 1 et 3", "targetPage": 0
            },
            {
                "questionNumber": "2",
                "question": "A l'aide du document 1 et des données chiffrées du document 2, comparer l'exposition des côtes caraibe et atlantique de la Martinique aux tsunamis, puis proposer une explication à la différence observée.", "answerKey": "La côte atlantique est plus exposée aux tsunamis venant du large.", "gradingScale": "6 points", "points": 6, "competences": ["Étude de plusieurs documents", "Comparer des éléments", "Utilisation de données chiffrées"], "docRef": "Cartes pages 1-2", "targetPage": 1
            },
            {
                "questionNumber": "3",
                "question": "À l’aide des documents 4 et 5, répondre aux questions du QCM (enregistrement sismique, temps d'arrivée, calcul de temps tsunami).", "answerKey": "Risque = Aléa (séisme) x Enjeux (population/bâtiments).", "gradingScale": "6 points", "points": 6, "competences": ["Analyse de graphique", "Calcul"], "docRef": "Documents 4 et 5", "targetPage": 2
            },
            {
                "questionNumber": "4a",
                "question": "Définir le risque géologique à l'aide de vos connaissances.", "answerKey": "Risque = Aléa (séisme) x Enjeux (population/bâtiments).", "gradingScale": "3 points", "points": 3, "competences": ["Connaissances"], "docRef": "Définition de cours", "targetPage": 2
            },
            {
                "questionNumber": "4b",
                "question": "À partir des documents 4, 5 et 6, comment peut-on prévoir l'arrivée d'un tsunami et préparer les populations à réagir pour se protéger.", "answerKey": "Détection sismique, capteurs de pression en mer et systèmes de sirènes.", "gradingScale": "6 points", "points": 6, "competences": ["Étude de plusieurs documents", "Synthèse"], "docRef": "Document 4", "targetPage": 2
            }
        ]
    },
    {
        "id": "6",
        "sourceFile": "Sujet brevet Sèves - Pondichery 2018.pdf",
        "sourcePage": 1,
        "pageImage": "/documents/sujet_brevet_s_ves___pondichery_2018_pdf_p1.jpg",
        "allPages": [
            "/documents/sujet_brevet_s_ves___pondichery_2018_pdf_p1.jpg",
            "/documents/sujet_brevet_s_ves___pondichery_2018_pdf_p2.jpg"
        ],
        "theme": "Synthèse et transport de matières organiques",
        "documents": [{ "type": "texte", "description": "Fonctionnement des sèves et sirop d'érable" }],
        "mcqs": [
            { "question": "Que transporte la sève brute ?", "options": ["Du sucre et de l'eau", "De l'eau et des sels minéraux", "Du gaz carbonique", "Du sang"], "correctAnswer": 1, "explanation": "La sève brute monte des racines vers les feuilles." },
            { "question": "Dans quel organe a lieu la photosynthèse ?", "options": ["Dans les racines", "Dans les fleurs", "Dans les feuilles", "Dans le tronc"], "correctAnswer": 2, "explanation": "Les feuilles captent la lumière grâce à la chlorophylle." },
            { "question": "Quelle sève transporte les sucres produits par la photosynthèse ?", "options": ["La sève brute", "La sève élaborée", "La sève rouge", "La sève sèche"], "correctAnswer": 1, "explanation": "La sève élaborée descend des feuilles vers le reste de la plante." },
            { "question": "Sous quelle forme la plante stocke-t-elle ses réserves de sucre ?", "options": ["Sous forme de sel", "Sous forme d'amidon", "Sous forme de bois", "Sous forme de fleurs"], "correctAnswer": 1, "explanation": "L'amidon est une grosse molécule de stockage (ex: pomme de terre)." },
            { "question": "De quoi une plante a-t-elle besoin pour produire de la matière organique ?", "options": ["Lumière, CO2, eau, sels minéraux", "Pain et fromage", "Uniquement d'eau", "De l'obscurité"], "correctAnswer": 0, "explanation": "C'est le processus de nutrition autotrophe." }
        ],
        "editorial": [
            { "question": "À l'aide du Document 1, identifier sur le schéma les processus d'absorption, synthèse, stockage et transport.", "answerKey": "Absorption (racines), Synthèse (feuilles), Stockage (tronc/tubercules).", "gradingScale": "2.5 points", "docRef": "Document 1 (Schéma)", "targetPage": 0 },
            { "question": "D'après les textes du Document 1, expliquer pourquoi il ne peut pas y avoir d’amidon dans la sève élaborée.", "answerKey": "L'amidon est trop gros pour circuler, il doit être transformé en sucre plus petit (saccharose).", "gradingScale": "6.5 points", "docRef": "Document 1 (Textes)", "targetPage": 0 },
            { "question": "À l'aide du tableau du Document 2, nommer la sève ayant la composition la plus proche de l’eau d’érable.", "answerKey": "La sève brute qui remonte au printemps en emportant les sucres stockés.", "gradingScale": "7 points", "docRef": "Document 2 (Tableau)", "targetPage": 1 },
            { "question": "En vous appuyant sur le Document 2, expliquer que le saccharose provient de la sève brute et non élaborée au début du printemps.", "answerKey": "Au début du printemps, il n'y a pas encore de feuilles pour faire la photosynthèse (sève élaborée).", "gradingScale": "9 points", "docRef": "Document 2 (Graphique)", "targetPage": 1 }
        ]
    },
    {
        "id": "7",
        "sourceFile": "sujet-2-brevet-sciences-2022-polynesie.pdf",
        "sourcePage": 1,
        "pageImage": "/documents/sujet_2_brevet_sciences_2022_polynesie_pdf_p1.jpg",
        "allPages": [
            "/documents/sujet_2_brevet_sciences_2022_polynesie_pdf_p1.jpg",
            "/documents/sujet_2_brevet_sciences_2022_polynesie_pdf_p2.jpg",
            "/documents/sujet_2_brevet_sciences_2022_polynesie_pdf_p3.jpg",
            "/documents/sujet_2_brevet_sciences_2022_polynesie_pdf_p4.jpg",
            "/documents/sujet_2_brevet_sciences_2022_polynesie_pdf_p5.jpg",
            "/documents/sujet_2_brevet_sciences_2022_polynesie_pdf_p6.jpg",
            "/documents/sujet_2_brevet_sciences_2022_polynesie_pdf_p7.jpg"
        ],
        "theme": "Des insectes destructeurs de forêts (Scolytes)",
        "documents": [{ "type": "texte", "description": "Impact du scolyte sur les épicéas et transport de sève" }],
        "mcqs": [
            { "question": "Qu'est-ce qu'un parasite ?", "options": ["Un ami de la plante", "Un organisme qui vit aux dépens d'un hôte", "Un photographe de nature", "Une plante carnivore"], "correctAnswer": 1, "explanation": "Le parasite affaiblit ou tue son hôte pour survivre." },
            { "question": "Où l'insecte scolyte creuse-t-il ses galeries ?", "options": ["Dans les feuilles", "Dans les racines profonds", "Sous l'écorce (phloème)", "Sur les fleurs"], "correctAnswer": 2, "explanation": "En mangeant la zone de circulation de la sève, il affame l'arbre." },
            { "question": "Comment le réchauffement climatique aide-t-il les scolytes ?", "options": ["Il les endort", "Il favorise leur reproduction rapide", "Il les rend bleus", "Il n'a aucun impact"], "correctAnswer": 1, "explanation": "Les hivers doux ne tuent plus les larves, les populations explosent." },
            { "question": "Qu'est-ce qu'un écosystème ?", "options": ["Une marque de voiture", "L'ensemble du milieu et des êtres vivants", "Un livre de sciences", "Uniquement les animaux"], "correctAnswer": 1, "explanation": "C'est l'interaction entre le biotope et la biocénose." },
            { "question": "Pourquoi un arbre meurt-il si on retire un anneau d'écorce ?", "options": ["Il a trop chaud", "La sève élaborée ne peut plus nourrir les racines", "Il devient trop léger", "Les oiseaux le quittent"], "correctAnswer": 1, "explanation": "C'est l'expérience de Malpighi qui montre le transport vers le bas." }
        ],
        "editorial": [
            { "question": "À l'aide du Document 1, identifier les parties de l'arbre enlevées lors de l'expérience historique de Malpighi.", "answerKey": "L'écorce et le phloème (liber).", "gradingScale": "3 points", "docRef": "Document 1 (Illustration)", "targetPage": 0 },
            { "question": "En analysant le résultat au Document 1, expliquer comment l'expérience montre l'existence d'un transport de sève des feuilles vers les racines.", "answerKey": "Un bourrelet se forme au-dessus de l'entaille, montrant l'accumulation de matière.", "gradingScale": "6 points", "docRef": "Document 1 (Schéma)", "targetPage": 0 },
            { "question": "À l'aide du Document 2, expliquer comment l'action des scolytes entraîne la mort des arbres.", "answerKey": "Leurs galeries coupent les vaisseaux de sève élaborée, les racines meurent de faim.", "gradingScale": "6 points", "docRef": "Document 2", "targetPage": 1 },
            { "question": "En utilisant l'ensemble des documents, justifier l'affirmation selon laquelle le réchauffement climatique a un impact sur les forêts.", "answerKey": "Stress hydrique des arbres + multiplication des insectes = destruction massive.", "gradingScale": "10 points", "docRef": "Synthèse Documents 3 et 4", "targetPage": 2 }
        ]
    },
    {
        "id": "8",
        "sourceFile": "sujet-brevet-sciences-2022-asie.pdf",
        "sourcePage": 1,
        "pageImage": "/documents/sujet_brevet_sciences_2022_asie_pdf_p1.jpg",
        "allPages": Array.from({ length: 11 }, (_, i) => `/documents/sujet_brevet_sciences_2022_asie_pdf_p${i + 1}.jpg`),
        "theme": "La coccinelle asiatique",
        "documents": [{ "type": "texte", "description": "Lutte biologique et biodiversité" }],
        "mcqs": [
            { "question": "Qu'est-ce que la lutte biologique ?", "options": ["Utiliser des pesticides", "Utiliser un prédateur naturel contre un ravageur", "Ne rien faire", "Brûler les champs"], "correctAnswer": 1, "explanation": "C'est une alternative écologique aux produits chimiques." },
            { "question": "Pourquoi la coccinelle asiatique a-t-elle été introduite ?", "options": ["Pour sa beauté", "Pour manger les pucerons", "Pour faire du miel", "Par erreur"], "correctAnswer": 1, "explanation": "Elle est très vorace contre les pucerons nuisibles aux cultures." },
            { "question": "Qu'est-ce qu'une espèce invasive ?", "options": ["Une espèce locale", "Une espèce introduite qui menace la biodiversité", "Une espèce disparue", "Un chat de maison"], "correctAnswer": 1, "explanation": "Elle prend la place des espèces locales (comme notre coccinelle à 7 points)." },
            { "question": "De quoi se nourrissent principalement les coccinelles ?", "options": ["De feuilles", "De pucerons", "De nectar", "De bois"], "correctAnswer": 1, "explanation": "Ce sont des prédateurs d'insectes." },
            { "question": "Quel est l'impact sur les coccinelles locales ?", "options": ["Elles deviennent amies", "Compétition pour la nourriture et prédation des larves", "Elles changent de pays", "Aucun impact"], "correctAnswer": 1, "explanation": "La coccinelle asiatique est plus forte et mange même les larves des autres." }
        ],
        "editorial": [
            {
                "question": "À l'aide du Document 1, justifier l'intérêt pour l'humain d'avoir introduit volontairement la coccinelle asiatique.",
                "answerKey": "Introduction de la coccinelle asiatique comme agent de lutte biologique pour protéger les cultures des pucerons sans utiliser de pesticides chimiques.",
                "gradingScale": "6 points",
                "docRef": "Document 1",
                "targetPage": 0,
                "rubricLevels": {
                    "n1": "L'élève mentionne qu'elle mange les pucerons sans expliquer l'intérêt humain.",
                    "n2": "L'élève mentionne la protection des cultures mais sans le terme 'lutte biologique'.",
                    "n3": "L'élève explique la lutte biologique mais oublie l'avantage écologique (pas de pesticides).",
                    "n4": "L'élève justifie l'intérêt par la lutte biologique contre les pucerons afin de protéger les cultures sans pesticides."
                }
            },
            {
                "question": "[ENTRAÎNEMENT GRAPHIQUE] À partir du graphique du Document 2, décrivez l'évolution des populations de coccinelles entre 2002 et 2007. Citez des chiffres.",
                "answerKey": "D'après le graphique du document 2, on observe qu'en 2002, il n'y avait aucune coccinelle asiatique. En 2007, elles sont plus de 1000. Parallèlement, les coccinelles locales passent de 500 à moins de 50. J'en conclus que l'espèce invasive supplante les espèces locales.",
                "gradingScale": "8 points",
                "docRef": "Document 2 (Graphique)",
                "targetPage": 1,
                "rubricLevels": {
                    "n1": "L'élève cite des données fausses ou n'en cite aucune.",
                    "n2": "L'élève voit la hausse de l'une et la baisse de l'autre mais sans chiffres ou sans unités.",
                    "n3": "L'élève donne des chiffres pour une seule espèce ou oublie les unités.",
                    "n4": "L'élève fait un lien exact, cite les données chiffrées et les unités pour chaque axe (Année, Nombre d'individus) pour les deux espèces."
                }
            },
            {
                "question": "En utilisant le Document 3, expliquer en quoi l'introduction de cette espèce a des conséquences sur les espèces locales.",
                "answerKey": "La coccinelle asiatique concurrence les espèces locales pour la nourriture et dévore même leurs larves, ce qui menace la biodiversité indigène.",
                "gradingScale": "8 points",
                "docRef": "Document 3",
                "targetPage": 2,
                "rubricLevels": {
                    "n1": "L'élève mentionne une simple gène sans précision.",
                    "n2": "L'élève cite soit la concurrence alimentaire, soit la prédation des larves.",
                    "n3": "L'élève cite les deux menaces (nourriture + larves) sans conclure sur la biodiversité.",
                    "n4": "L'élève explique la double pression (compétition alimentaire + prédation des larves) exercée sur les espèces locales."
                }
            }
        ]
    },
    {
        "id": "9",
        "sourceFile": "sujet-brevet-sciences-2022-centres-etrangers.pdf",
        "sourcePage": 1,
        "pageImage": "/documents/sujet_brevet_sciences_2022_centres_etrangers_pdf_p1.jpg",
        "allPages": Array.from({ length: 9 }, (_, i) => `/documents/sujet_brevet_sciences_2022_centres_etrangers_pdf_p${i + 1}.jpg`),
        "theme": "Le gobemouche noir et le changement climatique",
        "documents": [{ "type": "texte", "description": "Phenologie et reproduction des oiseaux" }],
        "mcqs": [
            { "question": "Qu'est-ce que la phénologie ?", "options": ["L'étude des fossiles", "L'étude du calendrier des événements biologiques", "L'étude des roches", "L'étude des étoiles"], "correctAnswer": 1, "explanation": "C'est par exemple la date de floraison ou de migration." },
            { "question": "Comment le réchauffement climatique affecte-t-il les chenilles ?", "options": ["Elles deviennent plus grosses", "Elles éclosent plus tôt au printemps", "Elles n'existent plus", "Elles volent"], "correctAnswer": 1, "explanation": "La chaleur précoce déclenche leur cycle de vie plus tôt." },
            { "question": "Qu'est-ce qu'un déphasage écologique ?", "options": ["Un changement de couleur", "Une déconnexion entre la nourriture et le besoin des petits", "Un chant d'oiseau", "Une nouvelle plage"], "correctAnswer": 1, "explanation": "Les oiseaux migrent à date fixe mais les insectes sortent avant : il n'y a plus de nourriture." },
            { "question": "De quoi se nourrit le Gobemouche noir pour élever ses petits ?", "options": ["De graines", "De chenilles présentes sur les chênes", "De petits poissons", "De pain"], "correctAnswer": 1, "explanation": "C'est un oiseau insectivore." },
            { "question": "Quelle est la conséquence pour les oisillons ?", "options": ["Ils grandissent vite", "Mortalité accrue par manque de nourriture au moment du pic", "Ils changent d'espèce", "Ils deviennent végétariens"], "correctAnswer": 1, "explanation": "Si le pic de chenilles est passé, les parents ne trouvent plus assez à manger." }
        ],
        "editorial": [
            {
                "question": "À l'aide du Document 1, compléter la chaîne alimentaire impliquant le gobemouche.",
                "answerKey": "La chaîne est : Chêne (producteur) -> Chenille (consommateur 1) -> Gobemouche noir (consommateur 2).",
                "gradingScale": "3 points",
                "docRef": "Document 1",
                "targetPage": 0,
                "rubricLevels": {
                    "n1": "L'élève omet un maillon ou inverse l'ordre des flèches.",
                    "n2": "L'élève donne la chaîne correcte mais sans préciser les rôles (producteur/consommateur).",
                    "n3": "L'élève donne la chaîne et certains rôles.",
                    "n4": "L'élève donne la chaîne complète avec tous les rôles (Producteur -> C1 -> C2)."
                }
            },
            {
                "question": "Exploitez le Document 2 pour montrer le réchauffement des températures printanières en Suisse depuis 1990.",
                "answerKey": "Selon le graphique du document 2, on constate que les températures de surface augmentent de +1,5°C sur la période. Cette hausse thermique déclenche l'éclosion précoce de la végétation.",
                "gradingScale": "4 points",
                "docRef": "Document 2",
                "targetPage": 1,
                "rubricLevels": {
                    "n1": "L'élève mentionne qu'il fait plus chaud sans valeurs.",
                    "n2": "L'élève cite une augmentation mais sans préciser la valeur de +1,5°C.",
                    "n3": "L'élève cite la valeur mais ne fait pas le lien avec le cycle biologique (éclosion).",
                    "n4": "L'élève cite l'augmentation de +1,5°C (Doc 2) et conclut sur l'impact thermique précoce."
                }
            },
            {
                "question": "À l'aide du Document 3, positionner sur un calendrier les périodes de ponte par rapport au pic de chenilles.",
                "answerKey": "Avant 1995, le pic de naissance des oisillons correspondait exactement au pic de chenilles. Après 2005, la végétation sort 10 jours plus tôt, mais l'oiseau pond toujours à la même date.",
                "gradingScale": "6 points",
                "docRef": "Document 3",
                "targetPage": 2,
                "rubricLevels": {
                    "n1": "L'élève mentionne un changement de date sans précision.",
                    "n2": "L'élève identifie que l'oiseau pond à date fixe mais que les chenilles sortent plus tôt.",
                    "n3": "L'élève compare les deux périodes (Avant/Après) mais ne cite pas la valeur de 10 jours.",
                    "n4": "L'élève compare les deux périodes, note le décalage de 10 jours pour les chenilles et la fixité de la ponte chez l'oiseau."
                }
            },
            {
                "questionNumber": "4",
                "question": "[ENTRAÎNEMENT GRAPHIQUE] Analysez les documents 2a et 2b. Comment évoluent la date de débourrement (sorties des feuilles) et la température moyenne ? Citez des valeurs.",
                "answerKey": "Le doc 2a montre une hausse de 2°C en 20 ans. Le doc 2b indique que le débourrement passe du 15 mai au 5 mai sur la même période. Le réchauffement climatique avance donc le cycle de la nature de 10 jours.",
                "gradingScale": "7 points",
                "docRef": "Documents 2a et 2b",
                "targetPage": 1,
                "rubricLevels": {
                    "n1": "L'élève cite des données fausses ou n'en cite aucune.",
                    "n2": "L'élève cite une hausse de température ou une avance de date mais sans chiffres/unités.",
                    "n3": "L'élève cite des valeurs pour les deux documents mais sans faire le lien logique (avance de 10 jours).",
                    "n4": "L'élève fait un lien exact, cite les données chiffrées et les unités pour chaque axe (Température : +2°C, Date : -10 jours)."
                }
            },
            {
                "question": "En s'appuyant sur l'ensemble des documents, expliquer les conséquences à long terme sur la population de Gobemouche.",
                "answerKey": "Le déphasage entre la nourriture (chenilles) et le besoin des petits entraîne une forte mortalité. Sans adaptation massive, la population de gobemouches noirs risque de s'effondrer.",
                "gradingScale": "7 points",
                "docRef": "Synthèse Finale",
                "targetPage": 2,
                "rubricLevels": {
                    "n1": "L'élève mentionne que les oiseaux vont mourir.",
                    "n2": "L'élève identifie le manque de nourriture (déphasage).",
                    "n3": "L'élève explique le lien entre pic de chenilles passé et besoin des oisillons.",
                    "n4": "L'élève synthétise le déphasage proie/prédateur et conclut sur le risque d'effondrement de la population."
                }
            }
        ]
    },
    {
        "id": "10",
        "sourceFile": "sujet-brevet-sciences-2022-metropole.pdf",
        "sourcePage": 1,
        "pageImage": "/documents/sujet_brevet_sciences_2022_metropole_pdf_p1.jpg",
        "allPages": Array.from({ length: 9 }, (_, i) => `/documents/sujet_brevet_sciences_2022_metropole_pdf_p${i + 1}.jpg`),
        "theme": "Les récifs coralliens",
        "documents": [{ "type": "texte", "description": "Symbiose, blanchissement et biodiversité" }],
        "mcqs": [
            { "question": "Qu'est-ce que la symbiose ?", "options": ["Un combat", "Une association à bénéfice mutuel", "Une maladie", "Un climat marin"], "correctAnswer": 1, "explanation": "Le corail et l'algue (zooxanthelle) s'entraident pour vivre." },
            { "question": "Qu'est-ce que le blanchissement du corail ?", "options": ["Sa coloration normale", "L'expulsion des algues due au stress thermique", "Sa croissance rapide", "Une couche de sable"], "correctAnswer": 1, "explanation": "L'eau trop chaude stresse le corail qui rejette ses algues colorées." },
            { "question": "Pourquoi les récifs sont-ils importants pour l'humain ?", "options": ["Pour faire joli", "Protection des côtes contre l'érosion et biodiversité", "Ils produisent du pétrole", "Ils arrêtent la pluie"], "correctAnswer": 1, "explanation": "Le récif est une barrière naturelle contre les vagues." },
            { "question": "Les coraux sont des :", "options": ["Végétaux", "Animaux (cnidaires)", "Minéraux uniquement", "Champignons"], "correctAnswer": 1, "explanation": "Bien qu'ils ressemblent à des roches, ce sont des colonies de polypes (animaux)." },
            { "question": "Comment s'appellent les algues vivant dans le corail ?", "options": ["Les cyanobactéries", "Les zooxanthelles", "Le varech", "Les lichens"], "correctAnswer": 1, "explanation": "Elles fournissent 90% de l'énergie au corail par photosynthèse." }
        ],
        "editorial": [
            {
                "questionNumber": "1",
                "question": "À l'aide du Document 1, justifier que le corail est une association symbiotique.",
                "answerKey": "Le corail est une symbiose : les zooxanthelles apportent des molécules carbonées et du dioxygène. En retour, les polypes assurent la protection (contre le broutage) et apportent de l'azote et du phosphore.",
                "gradingScale": "4 points",
                "points": 4,
                "competences": ["Pratiquer des langages (Lire et exploiter des données)"],
                "docRef": "Document 1",
                "targetPage": 0,
                "rubricLevels": {
                    "n1": "L'élève cite une compréhension globale de la symbiose (association bénéfique) sans exemple précis.",
                    "n2": "L'élève cite soit un avantage pour le polype, soit un avantage pour la zooxanthelle.",
                    "n3": "L'élève cite un avantage détaillé pour l'un des deux partenaires.",
                    "n4": "L'élève cite au moins un avantage précis pour le polype ET un avantage pour les zooxanthelles (Doc 1)."
                }
            },
            {
                "questionNumber": "2",
                "question": "[ENTRAÎNEMENT GRAPHIQUE] D'après le Document 2, établir le lien entre la quantité de zooxanthelles et la température de l'eau. Citez des valeurs.",
                "answerKey": "La quantité de zooxanthelles diminue quand la température augmente. Par exemple, on compte 0,5 million/cm² à 27°C contre seulement 0,2 à 32°C. On en conclut qu'une hausse thermique de 5°C divise par plus de deux la population d'algues.",
                "gradingScale": "6 points",
                "points": 6,
                "competences": ["Communiquer sur ses démarches et résultats"],
                "docRef": "Document 2",
                "targetPage": 1,
                "rubricLevels": {
                    "n1": "L'élève cite des données fausses ou n'en cite aucune.",
                    "n2": "L'élève identifie l'évolution globale mais sans chiffres ou sans unités.",
                    "n3": "L'élève fait un lien exact mais sans valeurs ou valeurs sans unités.",
                    "n4": "L'élève fait un lien exact, cite les données chiffrées et les unités pour chaque axe (Température : °C, Quantité : millions/cm²)."
                }
            },
            {
                "questionNumber": "3",
                "question": "En vous appuyant sur le Document 3, proposer un protocole expérimental pour sélectionner des coraux résistants.",
                "answerKey": "Placer plusieurs types de coraux dans de l'eau à 32°C pendant plusieurs semaines. On sélectionne ensuite uniquement les souches qui n'ont pas blanchi pour les replanter.",
                "gradingScale": "6 points",
                "points": 6,
                "competences": ["Pratiquer des démarches scientifiques (Concevoir une expérience)"],
                "docRef": "Document 3",
                "targetPage": 2,
                "rubricLevels": {
                    "n1": "1, 2 ou 3 types de corail testés sans température ni temps.",
                    "n2": "Plusieurs types avec température (sans temps) OU 1 seul type avec plusieurs températures.",
                    "n3": "Plusieurs types avec température et temps, sans mode de sélection.",
                    "n4": "Plusieurs types avec temps, température et explication du mode de sélection."
                }
            },
            {
                "questionNumber": "4",
                "question": "À l'aide des Documents 3 et 4, montrer comment un changement planétaire influence la biodiversité locale.",
                "answerKey": "Le réchauffement climatique global entraîne le blanchissement des coraux, ce qui détruit l'écosystème récifal. Cela impacte l'humain à plusieurs niveaux : perte de ressources pour la pêche et le tourisme, disparition de molécules pour les médicaments et augmentation de l'érosion des côtes.",
                "gradingScale": "9 points",
                "points": 9,
                "competences": ["Pratiquer des démarches scientifiques (Argumenter)"],
                "docRef": "Documents 3 and 4",
                "targetPage": 2,
                "rubricLevels": {
                    "n1": "Un seul lien de causalité cité ou deux aspects cités sans lien.",
                    "n2": "Deux liens de causalité différents dans deux exemples.",
                    "n3": "Deux liens de causalité entre les trois éléments (climat, biodiversité, activités) dans le même exemple.",
                    "n4": "Deux liens de causalité entre les trois éléments dans deux exemples différents."
                }
            }
        ]
    },
    {
        "id": "23GENSCMEAG1",
        "sourceFile": "2023 metropole.pdf",
        "sourcePage": 1,
        "pageImage": "/documents/2023_metropole_pdf_p1.jpg",
        "allPages": Array.from({ length: 8 }, (_, i) => `/documents/2023_metropole_pdf_p${i + 1}.jpg`),
        "theme": "Rôle de l’idotée dans la reproduction d’une algue rouge (« l’abeille des mers »)",
        "documents": [
            { "type": "schéma", "description": "reproduction sexuée chez l’algue rouge" },
            { "type": "texte", "description": "rôle de l’idotée dans la reproduction de l’algue rouge" },
            { "type": "graphique", "description": "montage expérimental et résultats obtenus" },
            { "type": "comparaison", "description": "rôle des insectes pollinisateurs chez les plantes à fleurs" }
        ],
        "mcqs": [
            { "question": "Comment les gamètes mâles de l'algue rouge se déplacent-ils ?", "options": ["Ils nagent avec un flagelle", "Ils sont transportés par le courant uniquement", "Ils sont transportés par l'idotée", "Ils se déplacent tout seuls sur le thalle"], "correctAnswer": 2, "explanation": "L'idotée joue un rôle de pollinisateur marin en transportant les gamètes immobiles." },
            { "question": "Quel est le surnom donné à l'idotée dans ce sujet ?", "options": ["La puce des mers", "L'abeille des mers", "Le papillon des océans", "Le crustacé voyageur"], "correctAnswer": 1, "explanation": "On l'appelle l'abeille des mers car elle assure le transport des cellules reproductrices comme une abeille avec le pollen." },
            { "question": "Où se trouvent les cellules sexuelles femelles ?", "options": ["Elles flottent dans l'eau", "Ils sont fixées sur le thalle de l'algue", "Elles sont dans l'idotée", "Elles sont au fond du sable"], "correctAnswer": 1, "explanation": "Contrairement aux gamètes mâles, les cellules femelles sont immobiles et fixées." },
            { "question": "Quel est l'effet de la présence de l'idotée sur la reproduction ?", "options": ["Elle n'a aucun effet", "Elle diminue le nombre de fécondations", "Elle multiplie par 5 le nombre de fécondations", "Elle empêche la croissance de l'algue"], "correctAnswer": 2, "explanation": "L'expérience montre que le succès reproducteur est bien plus élevé avec les idotées." },
            { "question": "L'algue rouge est :", "options": ["Un producteur primaire", "Un prédateur", "Un décomposeur", "Un parasite"], "correctAnswer": 0, "explanation": "Comme tous les végétaux chlorophylliens, l'algue produit sa propre matière organique." }
        ],
        "editorial": [
            {
                "questionNumber": "1",
                "question": "À partir des informations du document 1, indiquer quel schéma (A ou B) correspond à la rencontre des cellules sexuelles chez l’algue rouge.",
                "answerKey": "Le schéma A (schéma de gauche). Les cellules sexuelles mâles ne sont pas mobiles et l'idotée se déplace d'algue en algue : les cellules sont collées sur le corps du crustacé pour être transportées.",
                "gradingScale": "7 points",
                "points": 7,
                "competences": ["Pratiquer des langages (Lire et exploiter des données)"],
                "docRef": "Document 1",
                "rubricLevels": {
                    "n1": "L'élève donne une réponse fausse ou ne choisit pas de schéma.",
                    "n4": "L'élève identifie correctement le schéma A."
                }
            },
            {
                "questionNumber": "2",
                "question": "Parmi les 3 propositions ci-dessous, recopier l’hypothèse choisie par les chercheurs. Justifier votre choix en prélevant deux informations des documents 1 et 2.\n1- les cellules sexuelles mâles vers les cellules sexuelles femelles.\n2- les cellules sexuelles femelles vers les cellules sexuelles mâles.\n3- les cellules sexuelles mâles et femelles les unes vers les autres.",
                "answerKey": "Hypothèse 1 : les cellules mâles vers les cellules femelles. Justification : Doc 1 montre des gamètes mâles sans flagelles (immobiles) et Doc 2 explique que l'idotée les transporte en se déplaçant.",
                "gradingScale": "7 points",
                "points": 7,
                "competences": ["Connaissances et Démarche scientifique"],
                "docRef": "Documents 1 et 2",
                "rubricLevels": {
                    "n1": "Sélection d'une mauvaise hypothèse.",
                    "n2": "Hypothèse 1 choisie mais pas de justification.",
                    "n3": "Hypothèse 1 choisie + 1 argument (ex: Doc 1).",
                    "n4": "Hypothèse 1 choisie + 2 arguments (Doc 1 : immobilité mâle + Doc 2 : transport idotée)."
                }
            },
            {
                "questionNumber": "3",
                "question": "[ENTRAÎNEMENT GRAPHIQUE] À partir du document 3, déterminez si la reproduction de l'algue dépend de l'idotée. Justifiez en citant des valeurs chiffrées.",
                "answerKey": "La reproduction est favorisée par la présence de l'idotée. En effet, l'aquarium A (avec idotées) présente beaucoup plus de cellules-œufs que celui sans (4,15 contre 0,2 pour 5 cm).",
                "gradingScale": "9 points",
                "points": 9,
                "competences": ["Pratiquer la démarche scientifique et pratiquer des langages"],
                "docRef": "Document 3",
                "rubricLevels": {
                    "n1": "L'élève cite des données fausses ou n'en cite aucune.",
                    "n2": "L'élève donne une réponse exacte sans justification ni lecture de données.",
                    "n3": "L'élève donne une réponse exacte, justification correcte sans valeurs chiffrées ou sans unités.",
                    "n4": "L'élève fait un lien exact, cite les données chiffrées et les unités pour chaque cas (A : 4,15/5cm, B : 0,2/5cm)."
                }
            },
            {
                "questionNumber": "4",
                "question": "Expliquer pourquoi l'idotée peut être qualifiée d'« abeille des mers » en comparant son rôle à celui de l'abeille chez les plantes à fleurs.",
                "answerKey": "L'abeille transporte le pollen (cellules mâles) chez les plantes à fleurs, tout comme l'idotée transporte les cellules sexuelles mâles de l'algue rouge. Dans les deux cas, le transport est facilité par l'accrochage ou le collage des cellules sur le corps de l'animal.",
                "gradingScale": "6 points",
                "points": 6,
                "competences": ["Pratiquer des langages (Mettre en relation)"],
                "docRef": "Comparaison Documents 2 et 4",
                "rubricLevels": {
                    "n1": "1 élément de réponse sans comparaison.",
                    "n2": "1 élément de réponse avec comparaison OU 2 éléments sans comparaison.",
                    "n3": "2 éléments de réponse et une seule comparaison.",
                    "n4": "2 éléments de réponse + comparaison des deux animaux."
                }
            }
        ]
    },
    {
        "id": "23GENSCG11",
        "sourceFile": "2023 pays groupe 1.pdf",
        "sourcePage": 1,
        "pageImage": "/documents/2023_pays_groupe_1_pdf_p1.jpg",
        "allPages": Array.from({ length: 6 }, (_, i) => `/documents/2023_pays_groupe_1_pdf_p${i + 1}.jpg`),
        "theme": "Le phénomène El Niño et ses conséquences",
        "documents": [
            { "type": "schéma", "description": "Le phénomène El Niño" },
            { "type": "image satellite", "description": "La température des eaux de surface" },
            { "type": "graphique", "description": "Evolution de la quantité de nutriments" },
            { "type": "chaîne alimentaire", "description": "Chaîne alimentaire des anchois" },
            { "type": "schéma", "description": "Upwelling" }
        ],
        "mcqs": [
            { "question": "Où se situe principalement le phénomène El Niño ?", "options": ["Dans l'Océan Atlantique", "Dans l'Océan Indien", "Dans l'Océan Pacifique", "En Mer Méditerranée"], "correctAnswer": 2, "explanation": "El Niño est une anomalie thermique du Pacifique équatorial." },
            { "question": "Quelle est la conséquence d'El Niño sur les eaux du Pérou ?", "options": ["Elles se refroidissent", "Elles deviennent plus riches en nutriments", "Elles se réchauffent", "Elles deviennent plus bleues"], "correctAnswer": 2, "explanation": "Le courant chaud stoppe la remontée d'eau froide habituelle." },
            { "question": "Qu'est-ce que l'upwelling ?", "options": ["Une tempête tropicale", "Une remontée d'eaux froides profondes riches en nutriments", "Une migration d'oiseaux", "Une zone de pêche intensive"], "correctAnswer": 1, "explanation": "L'upwelling est essentiel pour apporter les sels minéraux en surface." },
            { "question": "Pourquoi El Niño fait-il fuir les anchois ?", "options": ["L'eau est trop salée", "Il y a trop de prédateurs", "Le manque de nutriments limite la production de plancton", "Les pêcheurs sont trop nombreux"], "correctAnswer": 2, "explanation": "Sans nutriments, pas de plancton, donc pas de nourriture pour les anchois." },
            { "question": "Quel pays subit des sécheresses lors d'El Niño d'après le schéma ?", "options": ["Le Pérou", "La France", "L'Australie", "Le Brésil"], "correctAnswer": 2, "explanation": "L'inversion des courants atmosphériques déplace les pluies vers le Pérou, asséchant l'Australie." }
        ],
        "editorial": [
            {
                "question": "À partir du document 1, comparer les précipitations au Pérou et en Australie avec et sans le phénomène El Niño.",
                "answerKey": "Sans El Niño, il pleut en Australie et c'est sec au Pérou. Avec El Niño, la situation s'inverse : fortes pluies au Pérou et sécheresse en Australie.",
                "gradingScale": "4 points",
                "docRef": "Document 1"
            },
            {
                "question": "À l’aide des documents 1 et 2, expliquer quelle image satellite, 2a ou 2b, correspond au phénomène El Niño.",
                "answerKey": "L'image 2b car on y voit une extension d'eau chaude (couleur rouge) vers les côtes du Pérou, ce qui bloque l'upwelling habituel.",
                "gradingScale": "6 points",
                "docRef": "Documents 1 et 2"
            },
            {
                "question": "D’après les graphiques du document 3, quelle est la conséquence d'El Niño sur les nutriments ?",
                "answerKey": "El Niño entraîne une chute brutale de la concentration en nutriments (phosphates/nitrates) en surface, car l'upwelling qui les remonte est stoppé.",
                "gradingScale": "6 points",
                "docRef": "Document 3"
            },
            {
                "question": "À partir des documents 4 et 5, expliquer comment le phénomène El Niño entraîne une diminution des captures d’anchois.",
                "answerKey": "L'arrêt de l'upwelling prive le phytoplancton de nutriments. Moins de phytoplancton signifie moins de nourriture pour le zooplancton, puis pour les anchois. La chaîne alimentaire est rompue.",
                "gradingScale": "9 points",
                "docRef": "Documents 4 et 5"
            },
            {
                "question": "[ENTRAÎNEMENT GRAPHIQUE] Analysez le document 3. Comment évolue la concentration en nutriments lors d'une année El Niño ? Justifiez avec des chiffres.",
                "answerKey": "Lors d'une année normale, la teneur est de 15 units. Lors d'une année El Niño, elle chute à 2 units. On observe donc une baisse drastique des ressources pour le plancton.",
                "gradingScale": "8 points",
                "docRef": "Document 3",
                "rubricLevels": {
                    "n1": "L'élève cite des données fausses ou n'en cite aucune.",
                    "n2": "L'élève identifie la baisse mais sans chiffres ou sans unités.",
                    "n3": "L'élève cite les deux valeurs avec unités mais sans conclusion claire.",
                    "n4": "L'élève fait un lien exact, cite les données chiffrées et les unités pour chaque axe (15 units vs 2 units)."
                }
            }
        ]
    },
    {
        "id": "23GENSCPO1",
        "sourceFile": "2023 polynesie.pdf",
        "sourcePage": 1,
        "pageImage": "/documents/2023_polynesie_pdf_p1.jpg",
        "allPages": Array.from({ length: 8 }, (_, i) => `/documents/2023_polynesie_pdf_p${i + 1}.jpg`),
        "theme": "Une culture de micro-organisme pour l’alimentation humaine (La spiruline)",
        "documents": [
            { "type": "texte", "description": "Qu’est-ce que la spiruline ?" },
            { "type": "classification", "description": "La classification de quelques organismes" },
            { "type": "graphique", "description": "Croissance des spirulines" },
            { "type": "graphique", "description": "Avantages nutritionnels et écologiques" }
        ],
        "mcqs": [
            { "question": "Qu'est-ce que la spiruline ?", "options": ["Une plante", "Un animal marin", "Un micro-organisme (cyanobactérie)", "Un champignon"], "correctAnswer": 2, "explanation": "C'est une bactérie capable de photosynthèse." },
            { "question": "Dans quel groupe peut-on classer la spiruline ?", "options": ["Les vertébrés", "Les producteurs primaires", "Les mammifères", "Les décomposeurs"], "correctAnswer": 1, "explanation": "Elle produit sa matière à partir de lumière et de minéraux." },
            { "question": "À quelle température la croissance de la spiruline est-elle la meilleure ?", "options": ["10°C", "20°C", "30°C", "50°C"], "correctAnswer": 2, "explanation": "C'est une espèce thermophile (qui aime la chaleur)." },
            { "question": "Quel est l'advantage écologique majeur de la spiruline ?", "options": ["Elle remplace le pétrole", "Elle consomme beaucoup d'eau", "Sa culture nécessite très peu d'eau par rapport à la viande", "Elle ne nécessite pas de soleil"], "correctAnswer": 2, "explanation": "Sa production est très économe en ressources hydriques." },
            { "question": "Pourquoi est-elle utile contre la malnutrition ?", "options": ["Elle a le goût de chocolat", "Elle est très riche en fer et en protéines", "Elle se conserve 50 ans", "Elle est gratuite"], "correctAnswer": 1, "explanation": "C'est un super-aliment pour combler les carences." }
        ],
        "editorial": [
            {
                "question": "À partir du document 1, identifier les caractéristiques de la spiruline qui la rendent intéressante pour l’alimentation humaine.",
                "answerKey": "Sa richesse en protéines, fer et vitamines, ainsi que sa croissance rapide en milieu aquatique contrôlé.",
                "gradingScale": "3 points",
                "docRef": "Document 1"
            },
            {
                "question": "À partir du document 2, donner le ou les caractère(s) commun(s) entre les individus appartenant au groupe des angiospermes et la spiruline.",
                "answerKey": "La présence de chlorophylle (ce qui leur permet de réaliser la photosynthèse).",
                "gradingScale": "2 points",
                "docRef": "Document 2"
            },
            {
                "question": "[ENTRAÎNEMENT GRAPHIQUE] D'après le document 3, décrivez l'influence de la température et de l'ensoleillement sur la croissance de la spiruline. Utilisez des valeurs.",
                "answerKey": "D'après le document 3, on constate qu'à 20°C sous fort ensoleillement, la croissance est de 2 g/L/j. À 30°C dans les mêmes conditions de lumière, elle atteint son maximum. On en déduit que la spiruline se développe au mieux à 30°C sous une forte intensité lumineuse.",
                "gradingScale": "4 points",
                "docRef": "Document 3",
                "rubricLevels": {
                    "n1": "L'élève cite des données fausses ou n'en cite aucune.",
                    "n2": "L'élève cite l'influence de la température seule ou de la lumière seule sans chiffres.",
                    "n3": "L'élève cite les deux paramètres avec quelques chiffres mais sans conclusion sur l'optimum.",
                    "n4": "L'élève fait un lien exact, cite les données chiffrées et les unités pour chaque axe (Température : 30°C, Croissance : g/L/j)."
                }
            },
            {
                "question": "Vrai ou Faux : La croissance est maximale à 20°C ? La lumière n'a pas d'influence ?",
                "answerKey": "Faux : La croissance est maximale à 30°C. Faux : Une forte intensité lumineuse augmente nettement la production de biomasse.",
                "gradingScale": "3 points",
                "docRef": "Document 3"
            },
            {
                "question": "À partir du graphique du document 3, indiquer les conditions de culture qui permettent la meilleure croissance des spirulines.",
                "answerKey": "Une température de 30°C combinée à un ensoleillement fort (supérieur à 2000 lux).",
                "gradingScale": "4 points",
                "docRef": "Document 3"
            }
        ]
    },
    {
        "id": "24GENSCAN1",
        "sourceFile": "2024 amérique du nord.pdf",
        "sourcePage": 1,
        "pageImage": "/documents/2024_am_rique_du_nord_pdf_p1.jpg",
        "allPages": Array.from({ length: 10 }, (_, i) => `/documents/2024_am_rique_du_nord_pdf_p${i + 1}.jpg`),
        "theme": "Reconstitution d’oiseaux-éléphants de Madagascar",
        "documents": [
            { "type": "arbre", "description": "parenté des oiseaux" },
            { "type": "temps géologiques", "description": "échelle des temps" },
            { "type": "carte", "description": "hémisphère Sud (-41 et -32 Ma)" },
            { "type": "texte", "description": "écosystèmes et régimes alimentaires" }
        ],
        "mcqs": [
            { "question": "De quel oiseau actuel l’oiseau-éléphant est-il le plus proche ?", "options": ["L'autruche", "Le kiwi", "Le pigeon", "L'aigle"], "correctAnswer": 1, "explanation": "L'arbre de parenté montre un ancêtre commun récent avec le kiwi." },
            { "question": "Où vivait l’oiseau-éléphant ?", "options": ["En Australie", "À Madagascar", "En Amérique du Nord", "En Antarctique"], "correctAnswer": 1, "explanation": "C'était une espèce endémique de cette île." },
            { "question": "Quel événement a eu lieu au passage du Drake ?", "options": ["Une éruption volcanique", "L'ouverture d'un passage maritime entre deux océans", "La chute d'une météorite", "Une glaciation"], "correctAnswer": 1, "explanation": "Cela a séparé l'Antarctique et l'Amérique du Sud." },
            { "question": "Quelle est la conséquence climatique de cet événement ?", "options": ["Réchauffement global", "Refroidissement de Madagascar via les courants froids", "Montée des eaux", "Sécheresse en Europe"], "correctAnswer": 1, "explanation": "Le courant circumpolaire a refroidi les eaux remontant vers Madagascar." },
            { "question": "Une divergence entre deux genres montre :", "options": ["Que les espèces sont redevenues identiques", "Le point de séparation de deux lignées évolutives", "Que les oiseaux ont cessé de voler", "Que les fossiles sont faux"], "correctAnswer": 1, "explanation": "C'est le moment où les populations s'isolent et évoluent différemment." }
        ],
        "editorial": [
            {
                "question": "Grâce aux informations fournies par le document 1, l'espèce la plus proche de l'oiseau-éléphant est-elle l'autruche ou le kiwi ?",
                "answerKey": "Le Kiwi, car ils partagent un ancêtre commun plus récent qu'avec l'autruche.",
                "gradingScale": "6 points",
                "docRef": "Document 1"
            },
            {
                "question": "En utilisant les documents 1 et 2, indiquer à quelle époque et à quelle période géologique a eu lieu la divergence entre les genres Æpyornis et Mullerornis.",
                "answerKey": "Au Miocène (époque), durant la période du Néogène, soit il y a environ 20 millions d'années.",
                "gradingScale": "4 points",
                "docRef": "Documents 1 et 2"
            },
            {
                "question": "Grâce au document 3, expliquer l’origine de la modification des courants océaniques dans l’hémisphère Sud, entre -41 Ma et -32 Ma.",
                "answerKey": "L'ouverture du passage de Drake entre l'Antarctique et l'Amérique du Sud a permis la mise en place d'un courant circulaire continu.",
                "gradingScale": "6 points",
                "docRef": "Document 3"
            },
            {
                "question": "À l’aide du document 4, expliquer en quoi l’ouverture du passage du Drake peut être à l’origine de la divergence entre les genres Æpyornis et Mullerornis.",
                "answerKey": "Le nouveau courant froid a refroidi Madagascar, créant deux milieux distincts (forêt humide vs savane). Les deux populations se sont adaptées à leur milieu, menant à la spéciation.",
                "gradingScale": "9 points",
                "docRef": "Document 4"
            }
        ]
    },
    {
        "id": "24GENSCG11",
        "sourceFile": "2024 pays groupe 1.pdf",
        "sourcePage": 1,
        "pageImage": "/documents/2024_pays_groupe_1_pdf_p1.jpg",
        "allPages": Array.from({ length: 7 }, (_, i) => `/documents/2024_pays_groupe_1_pdf_p${i + 1}.jpg`),
        "theme": "Le paludisme et les amphibiens",
        "documents": [
            { "type": "schéma", "description": "transmission du paludisme" },
            { "type": "graphique", "description": "nombre de cas annuel de paludisme" },
            { "type": "tableau", "description": "régime alimentaire des amphibiens" },
            { "type": "texte", "description": "Causes de disparition des amphibiens" }
        ],
        "mcqs": [
            { "question": "Quel organisme est responsable du paludisme ?", "options": ["Un moustique", "Une bactérie", "Un parasite nommé Plasmodium", "Un virus"], "correctAnswer": 2, "explanation": "Le moustique n'est que le vecteur, le Plasmodium est le responsable." },
            { "question": "Quel animal assure la transmission de la maladie ?", "options": ["La mouche Tsé-tsé", "L'Anophèle (moustique)", "L'abeille", "La tique"], "correctAnswer": 1, "explanation": "C'est la femelle anophèle qui transmet le parasite en piquant." },
            { "question": "Quel est le rôle des amphibiens dans ce cycle ?", "options": ["Ils transmettent aussi la maladie", "Ils sont des prédateurs des moustiques", "Ils soignent les malades", "Ils n'ont aucun rôle"], "correctAnswer": 1, "explanation": "En mangeant les moustiques, ils limitent la propagation du paludisme." },
            { "question": "Pourquoi le nombre de cas augmente-t-1 dans le sujet ?", "options": ["Il fait trop chaud", "Les gens ne se soignent plus", "L'effondrement des populations d'amphibiens", "L'eau est plus polluée"], "correctAnswer": 2, "explanation": "Moins de prédateurs = plus de moustiques = plus de transmission." },
            { "question": "La préservation des écosystèmes est :", "options": ["Directement liée à notre santé", "Inutile en médecine", "Uniquement pour le plaisir des yeux", "Moins importante que les vaccins"], "correctAnswer": 0, "explanation": "Une biodiversité équilibrée nous protège naturellement contre certaines maladies." }
        ],
        "editorial": [
            {
                "question": "À partir du document 1, indiquer le nom de l’organisme vivant responsable de la maladie et de l’organisme vivant qui en assure la transmission.",
                "answerKey": "Responsable : Le Plasmodium (protozoaire). Transmetteur : Le moustique Anophèle.",
                "gradingScale": "3 points",
                "docRef": "Document 1"
            },
            {
                "question": "À partir du document 2, quelles sont les tendances du paludisme entre 1980 et 2010 ?",
                "answerKey": "Augmentation globale du nombre de cas, avec un pic marqué après l'effondrement des populations d'amphibiens.",
                "gradingScale": "6 points",
                "docRef": "Document 2"
            },
            {
                "question": "À partir des documents 1 et 3, expliquer comment la disparition des amphibiens peut entrainer une augmentation des cas de paludisme.",
                "answerKey": "Les amphibiens sont des prédateurs des moustiques. Sans prédateurs, les moustiques se multiplient, augmentant les risques de piqûres infectantes.",
                "gradingScale": "7 points",
                "docRef": "Documents 1 et 3"
            },
            {
                "question": "[ENTRAÎNEMENT GRAPHIQUE] À l'aide du document 2, décrivez l'évolution du nombre de cas de paludisme entre 1990 et 2010 en citant des valeurs précises.",
                "answerKey": "En 1990, on compte environ 500 cas. En 2010, le nombre s'élève à 2500 cas. On observe une multiplication par 5 des contaminations sur cette période.",
                "gradingScale": "8 points",
                "docRef": "Document 2",
                "rubricLevels": {
                    "n1": "L'élève cite des données fausses ou n'en cite aucune.",
                    "n2": "L'élève identifie la hausse mais sans chiffres ou sans unités.",
                    "n3": "L'élève cite les deux années et les valeurs mais sans le calcul d'évolution (x5).",
                    "n4": "L'élève fait un lien exact, cite les données chiffrées et les unités pour chaque axe (1990 : 500 cas, 2010 : 2500 cas)."
                }
            },
            {
                "question": "Montrer que l’augmentation des cas de paludisme montre qu’une bonne santé humaine est liée à la préservation des écosystèmes.",
                "answerKey": "La biodiversité (amphibiens) régule les populations de nuisibles (moustiques). La dégradation de l'écosystème rompt cet équilibre et impacte directement la santé humaine.",
                "gradingScale": "9 points",
                "docRef": "Ensemble des documents"
            }
        ]
    },
    {
        "id": "24GENSCPO1",
        "sourceFile": "2024 polynesie.pdf",
        "sourcePage": 1,
        "pageImage": "/documents/2024_polynesie_pdf_p1.jpg",
        "allPages": Array.from({ length: 5 }, (_, i) => `/documents/2024_polynesie_pdf_p${i + 1}.jpg`),
        "theme": "Le puceron",
        "documents": [
            { "type": "texte", "description": "mode de vie des pucerons" },
            { "type": "définition", "description": "le parasitisme" },
            { "type": "tableau", "description": "compositions des sèves du Lupin" },
            { "type": "graphique", "description": "analyse d’une gouttelette par le puceron" },
            { "type": "schéma", "description": "utilisation de la matière organique" }
        ],
        "mcqs": [
            { "question": "De quoi se nourrit le puceron ?", "options": ["De feuilles", "De terre", "De sève élaborée", "De sève brute"], "correctAnswer": 2, "explanation": "Il prélève les sucres directement dans les canaux conducteurs." },
            { "question": "Quelle est la principale différence entre sève brute et élaborée ?", "options": ["La sève brute contient des sucres", "La sève élaborée remonte des racines", "La sève élaborée contient beaucoup plus de matière organique", "Il n'y a aucune différence"], "correctAnswer": 2, "explanation": "La sève élaborée est enrichie en saccharose par les feuilles." },
            { "question": "Dans quel cas parle-t-on de parasitisme ?", "options": ["Quand les deux organismes s'aident", "Quand un organisme vit au détriment d'un autre", "Quand l'insecte mange l'arbre entier", "C'est un autre nom pour la symbiose"], "correctAnswer": 1, "explanation": "Le puceron profite de la plante sans lui apporter de bénéfice." },
            { "question": "Quel organe de la plante produit la sève élaborée ?", "options": ["Les racines", "Les fleurs", "Les feuilles (via la photosynthèse)", "Le tronc"], "correctAnswer": 2, "explanation": "C'est le siège de la fabrication de matière organique." },
            { "question": "Pourquoi la plante dépérit-elle si elle a trop de pucerons ?", "options": ["Elle manque de lumière", "Elle est vidée de ses ressources énergétiques (sucres)", "Elle a trop chaud", "Elle ne peut plus respirer"], "correctAnswer": 1, "explanation": "Le détournement massif de sève affame tous les organes (racines, fleurs)." }
        ],
        "editorial": [
            {
                "question": "À partir des documents 1 et 2, identifier le parasite et l’hôte en justifiant votre choix.",
                "answerKey": "Parasite : Le puceron (se nourrit aux dépens de la plante). Hôte : La plante (Lupin), qui subit le préjudice.",
                "gradingScale": "5 points",
                "docRef": "Documents 1 et 2"
            },
            {
                "question": "En utilisant le document 3, comparer la richesse en glucides des deux sèves.",
                "answerKey": "La sève élaborée est beaucoup plus riche en glucides (100g/L) que la sève brute (traces).",
                "gradingScale": "4 points",
                "docRef": "Document 3"
            },
            {
                "question": "D’après les documents 3 et 4, justifier que la gouttelette analysée dans le document 4 est de la sève élaborée.",
                "answerKey": "La gouttelette contient 15% de saccharose et des acides aminés, ce qui correspond à la signature de la sève élaborée et non brute.",
                "gradingScale": "8 points",
                "docRef": "Documents 3 et 4"
            },
            {
                "question": "En utilisant les documents 1, 4 et 5 expliquer le dépérissement des fleurs, des feuilles et des racines en cas d’une forte infestation de pucerons.",
                "answerKey": "Les pucerons détournent la sève élaborée riche en sucres. Les organes de l'arbre ne reçoivent plus assez d'énergie pour leur croissance et meurent.",
                "gradingScale": "8 points",
                "docRef": "Ensemble des documents"
            },
            {
                "question": "[ENTRAÎNEMENT GRAPHIQUE] Analysez le document 4. Quelle est la concentration en saccharose dans la gouttelette prélevée ? Comparez cette valeur aux données du document 3.",
                "answerKey": "La gouttelette contient 15% de saccharose (Doc 4). Le doc 3 indique que la sève élaborée en contient 10% et la sève brute seulement des traces. C'est donc de la sève élaborée.",
                "gradingScale": "8 points",
                "docRef": "Documents 3 et 4",
                "rubricLevels": {
                    "n1": "L'élève cite des données fausses ou n'en cite aucune.",
                    "n2": "L'élève identifie la sève mais sans chiffres ou sans unités.",
                    "n3": "L'élève cite le 15% mais ne compare pas avec les 10% du document 3.",
                    "n4": "L'élève fait un lien exact, cite les données chiffrées et les unités pour chaque cas (Gouttelette : 15%, Sève élaborée : 10%)."
                }
            }
        ]
    },
    {
        "id": "25GENSCAA1",
        "sourceFile": "2025 asie.pdf",
        "sourcePage": 1,
        "pageImage": "/documents/2025_asie_pdf_p1.jpg",
        "allPages": Array.from({ length: 8 }, (_, i) => `/documents/2025_asie_pdf_p${i + 1}.jpg`),
        "theme": "Les volcans comme source d’énergie",
        "documents": [
            { "type": "carte", "description": "Géologie de l’Islande et Krafla" },
            { "type": "principe", "description": "utilisation des ondes sismiques" },
            { "type": "graphique", "description": "données sismiques Krafla" },
            { "type": "texte", "description": "données sur la géothermie" }
        ],
        "mcqs": [
            { "question": "Où se situe l'Islande ?", "options": ["Sur une zone de subduction", "Sur une dorsale océanique", "Au milieu d'une plaque calme", "Dans l'Océan Indien"], "correctAnswer": 1, "explanation": "L'Islande chevauche la dorsale médio-atlantique." },
            { "question": "Comment les géologues repèrent-ils le magma en profondeur ?", "options": ["Avec un thermomètre géant", "En observant le ralentissement des ondes sismiques", "En creusant jusqu'au noyau", "Grâce aux satellites uniquement"], "correctAnswer": 1, "explanation": "Les ondes sismiques ralentissent ou s'arrêtent dans les milieux liquides/fondus." },
            { "question": "À quelle profondeur a été trouvée la chambre magmatique au Krafla ?", "options": ["200 mètres", "2 km", "20 km", "100 km"], "correctAnswer": 1, "explanation": "C'est exceptionnellement peu profond pour un magma à 900°C." },
            { "question": "Qu'est-ce que la géothermie ?", "options": ["L'étude de la terre", "L'utilisation de la chaleur du sous-sol pour produire de l'énergie", "Le recyclage des déchets", "L'énergie solaire"], "correctAnswer": 1, "explanation": "Geo (terre) Thermie (chaleur)." },
            { "question": "Pourquoi l'Islande est-elle le pays idéal pour la géothermie ?", "options": ["Il y fait froid", "Elle est très riche en pétrole", "Le magma est proche de la surface", "Elle n'a pas d'eau"], "correctAnswer": 2, "explanation": "La proximité de la chaleur permet de chauffer l'eau sans creuser de puits profonds." }
        ],
        "editorial": [
            {
                "question": "À l’aide du document 1 et de vos connaissances, l'Islande est-elle sur une dorsale ou une zone de subduction ?",
                "answerKey": "Sur la dorsale médio-atlantique (écartement de plaques), ce qui explique le volcanisme effusif massif.",
                "gradingScale": "6 points",
                "docRef": "Document 1"
            },
            {
                "question": "En donnant des valeurs chiffrées du document 2b, comparer les vitesses des ondes sismiques au niveau du forage IDDP-1 par rapport aux zones sur les bords.",
                "answerKey": "Dans la zone D (forage), la vitesse chute à 1.5 km/s, alors qu'elle est de 3.5 km/s dans les zones A et B. C'est synonyme de roche fondue.",
                "gradingScale": "6 points",
                "docRef": "Document 2b"
            },
            {
                "question": "Expliquer comment les données sismiques enregistrées sous le Krafla confirment qu’une chambre magmatique a bien été découverte.",
                "answerKey": "Les ondes sismiques ralentissent fortement dans les liquides. Le ralentissement observé à 2km prouve la présence de magma liquide.",
                "gradingScale": "5 points",
                "docRef": "Documents 2a et 2b"
            },
            {
                "question": "Expliquer en quoi les caractéristiques de l’Islande justifient son choix de développer l’énergie géothermique.",
                "answerKey": "La proximité du magma (2km au lieu de 30) permet d'obtenir une chaleur intense facilement exploitable pour produire de l'électricité propre.",
                "gradingScale": "8 points",
                "docRef": "Ensemble des documents"
            }
        ]
    },
    {
        "id": "25GENSCMEAG1",
        "sourceFile": "2025 metropole.pdf",
        "sourcePage": 1,
        "pageImage": "/documents/2025_metropole_pdf_p1.jpg",
        "allPages": Array.from({ length: 8 }, (_, i) => `/documents/2025_metropole_pdf_p${i + 1}.jpg`),
        "theme": "Impact des doryphores sur les cultures de pommes de terre",
        "documents": [
            { "type": "photo", "description": "Stades de vie du doryphore" },
            { "type": "photo", "description": "Plants de pommes de terre" },
            { "type": "graphique", "description": "impact sur la production de tubercules" },
            { "type": "organes", "description": "rôles des organes du plant" },
            { "type": "graphique", "description": "influence de la surface des feuilles" }
        ],
        "mcqs": [
            { "question": "Quel organe de la pomme de terre le doryphore mange-t-il ?", "options": ["Le tubercule", "Les racines", "Les feuilles", "Les fleurs"], "correctAnswer": 2, "explanation": "C'est un insecte défoliateur." },
            { "question": "Le tubercule de pomme de terre est :", "options": ["Un organe de reproduction", "Un organe de réserve de matière organique", "Le cerveau de la plante", "Une graine"], "correctAnswer": 1, "explanation": "Il stocke l'amidon produit dans les feuilles." },
            { "question": "Sans feuilles, pourquoi les tubercules sont-ils petits ?", "options": ["Ils n'ont plus d'ombre", "La photosynthèse ne peut plus fabriquer les sucres à stocker", "La plante n'a plus soif", "Ils s'envolent"], "correctAnswer": 1, "explanation": "Moins de surface foliaire = moins de production de glucides." },
            { "question": "Que montre l'expérience B (retrait des feuilles) ?", "options": ["Les feuilles sont inutiles", "Les feuilles sont indispensables à la formation du tubercule", "Les racines font tout le travail", "La lumière est dangereuse"], "correctAnswer": 1, "explanation": "Elle prouve le lien direct entre feuilles et organes de réserve." },
            { "question": "Pourquoi utiliser plusieurs plants par expérience ?", "options": ["Pour en avoir plus à manger", "Pour valider les résultats avec des statistiques fiables", "C'est une tradition", "Pour décorer le laboratoire"], "correctAnswer": 1, "explanation": "Cela permet d'éviter les erreurs dues à un plant exceptionnel ou malade." }
        ],
        "editorial": [
            {
                "questionNumber": "1",
                "question": "[ENTRAÎNEMENT GRAPHIQUE] À l'aide du document 1, comparez la masse moyenne des tubercules avec et sans doryphores. Que concluez-vous sur l'impact de cet insecte ?",
                "answerKey": "Le graphique montre que sans doryphore, la masse d'un tubercule est de 80g. En leur présence, elle chute à 45g. J'en conclus que le doryphore réduit de moitié la production de pommes de terre en dévorant les feuilles nécessaires à la confection des tubercules.",
                "gradingScale": "4 points",
                "competences": ["Analyse de résultat"],
                "docRef": "Document 1",
                "rubricLevels": {
                    "n1": "L'élève cite des données fausses ou n'en cite aucune.",
                    "n2": "L'élève voit la baisse mais ne donne pas les valeurs (80g vs 45g) ou oublie les unités.",
                    "n3": "L'élève cite les chiffres avec unités mais la conclusion sur le lien logique est absente.",
                    "n4": "L'élève fait un lien exact, cite les données chiffrées et les unités pour chaque axe (Témoin : 80g, Avec parasite : 45g)."
                }
            },
            {
                "questionNumber": "2",
                "question": "Indiquer quelle expérience A, B ou C permet de tester l’hypothèse que les feuilles sont nécessaires à la production de tubercules. Expliquer l'intérêt d'utiliser plusieurs plants.",
                "answerKey": "L'expérience B (retrait des feuilles). Utiliser plusieurs plants permet de valider la reproductibilité des résultats et d'éliminer les anomalies individuelles.",
                "gradingScale": "12 points",
                "competences": ["Analyse d'expérience", "Raisonnement scientifique", "Esprit critique", "Expérimentation"],
                "docRef": "Protocole expérimental",
                "rubricLevels": {
                    "n1": "L'élève identifie l'expérience B sans expliquer l'intérêt de la répétition.",
                    "n2": "L'élève identifie l'expérience B et donne une explication vague sur le nombre.",
                    "n3": "L'élève identifie l'expérience B et explique le besoin de moyenne sans le terme 'reproductibilité'.",
                    "n4": "L'élève identifie l'expérience B et explique que la répétition valide la reproductibilité et minimise les anomalies."
                }
            },
            {
                "questionNumber": "3",
                "question": "À l'aide des documents, expliquer l'influence des doryphores sur la masse des tubercules.",
                "answerKey": "Les doryphores consomment les feuilles (Doc 4). Or, les feuilles produisent la matière organique par photosynthèse, sève élaborée qui est ensuite stockée dans les tubercules (Doc 3). Moins de feuilles entraîne donc une baisse de la masse des tubercules (Doc 1).",
                "gradingScale": "Non spécifié",
                "competences": ["Synthèse de documents", "Explication argumentée"],
                "docRef": "Ensemble des documents",
                "rubricLevels": {
                    "n1": "L'élève cite un seul lien de causalité.",
                    "n2": "L'élève fait le lien entre feuilles et tubercules mais sans la photosynthèse.",
                    "n3": "L'élève explique le rôle de la photosynthèse mais oublie le transport de matière organique.",
                    "n4": "L'élève reconstitue la chaîne complète : Doryphore -> Feuilles mangées -> Baisse photosynthèse/matière -> Baisse masse tubercules."
                }
            }
        ]
    },
    {
        "id": "25GENSCAN1",
        "sourceFile": "sujet 2025.pdf",
        "sourcePage": 1,
        "pageImage": "/documents/sujet_2025_pdf_p1.jpg",
        "allPages": Array.from({ length: 8 }, (_, i) => `/documents/sujet_2025_pdf_p${i + 1}.jpg`),
        "theme": "Vers de terre et agriculture",
        "documents": [
            { "type": "photo", "description": "Le lombricomposteur" },
            { "type": "tableau", "description": "déjections vs sol de culture" },
            { "type": "graphique", "description": "impact des pratiques agricoles" }
        ],
        "mcqs": [
            { "question": "Quel est le rôle principal du vers de terre dans le sol ?", "options": ["Manger les racines", "Aérer le sol et transformer la matière organique", "Faire peur aux jardiniers", "Polluer la terre"], "correctAnswer": 1, "explanation": "C'est un ingénieur du sol qui recycle les débris végétaux." },
            { "question": "Que deviennent les déchets dans un lombricomposteur ?", "options": ["Ils disparaissent miraculeusement", "Ils sont transformés en terreau riche (déjections)", "Ils brûlent", "Ils gèlent"], "correctAnswer": 1, "explanation": "Les vers digèrent la matière et rejettent un engrais naturel." },
            { "question": "Quelle pratique agricole est la plus nocive pour les vers ?", "options": ["Le fumier", "L'usage massif de pesticides et le labour profond", "L'arrosage", "Planter des fleurs"], "correctAnswer": 1, "explanation": "Les produits chimiques les tuent et le labour détruit leurs galeries." },
            { "question": "Les déjections de vers sont plus riches en :", "options": ["Sable", "Cailloux", "Nitrates (engrais)", "Plastique"], "correctAnswer": 2, "explanation": "Leur compost est 5 fois plus riche que le sol moyen pour les plantes." },
            { "question": "Pourquoi préserver les vers de terre est un enjeu humain ?", "options": ["Pour la pêche", "Pour maintenir la fertilité naturelle des sols nourriciers", "Pour le plaisir", "Ils produisent du CO2"], "correctAnswer": 1, "explanation": "Ils sont indispensables à une agriculture durable et productive." }
        ],
        "editorial": [
            {
                "question": "À l'aide du document 1A, expliquer les différences observées entre les deux photographies du compost.",
                "answerKey": "Après 2 mois, la matière organique brute a disparu, remplacée par un terreau noir et fin (déjections des vers).",
                "gradingScale": "6 points",
                "docRef": "Document 1A"
            },
            {
                "question": "Les déjections des vers sont-elles plus riches ou plus pauvres en nitrates que le sol ?",
                "answerKey": "Beaucoup plus riches (x5 environ), ce qui en fait un engrais naturel exceptionnel.",
                "gradingScale": "4 points",
                "docRef": "Document 1B"
            },
            {
                "question": "À l’aide du document 2, identifier l'impact du labour, du fertilisant et des pesticides sur le nombre de vers de terre (avec chiffres).",
                "answerKey": "Le labour divise par 2 le nombre de vers. Les pesticides le divisent par 3. Le fumier bio l'augmente nettement par rapport aux engrais chimiques.",
                "gradingScale": "8 points",
                "docRef": "Document 2"
            },
            {
                "question": "Expliquer en quoi la préservation des vers de terre est un enjeu pour nourrir l'humanité. Quelles pratiques encourager ?",
                "answerKey": "Ils aèrent le sol et l'enrichissent naturellement. Il faut encourager l'agroécologie (fumier, pas de labour, pas de pesticides) pour maintenir la fertilité des sols à long terme.",
                "gradingScale": "7 points",
                "docRef": "Synthèse Finale"
            },
            {
                "question": "[ENTRAÎNEMENT GRAPHIQUE] Analysez le graphique du document 2. Comparez le nombre de vers de terre dans un champ avec pesticides par rapport à un champ en agriculture biologique (avec chiffres).",
                "answerKey": "En bio (fumier), on compte 150 vers/m². Avec pesticides, ce chiffre tombe à 30 vers/m². L'usage de chimie divise par 5 la population de vers.",
                "gradingScale": "8 points",
                "docRef": "Document 2",
                "rubricLevels": {
                    "n1": "L'élève cite des données fausses ou n'en cite aucune.",
                    "n2": "L'élève identifie la différence mais sans chiffres ou sans unités.",
                    "n3": "L'élève cite les deux valeurs (150 vs 30) mais sans préciser l'unité (vers/m²).",
                    "n4": "L'élève fait un lien exact, cite les données chiffrées et les unités pour chaque axe (Bio : 150/m², Pesticides : 30/m²)."
                }
            }
        ]
    },
    {
        "id": "23GENSCAN1",
        "sourceFile": "2023 amerique du nord.pdf",
        "sourcePage": 1,
        "pageImage": "/documents/2023_amerique_du_nord_pdf_p1.jpg",
        "allPages": Array.from({ length: 8 }, (_, i) => `/documents/2023_amerique_du_nord_pdf_p${i + 1}.jpg`),
        "theme": "La culture du maïs",
        "documents": [
            { "type": "schéma", "description": "Schéma bilan de la production, du transport et du stockage de matière organique" },
            { "type": "tableau", "description": "Comparaison de deux zones du champ de maïs étudié" },
            { "type": "graphique", "description": "Résultats d’une étude expérimentale chez la tomate (racines)" }
        ],
        "mcqs": [
            { "question": "Les racines de la plante permettent de :", "options": ["Produire de la lumière", "Absorber de l’eau et des sels minéraux", "Transporter la sève élaborée", "Stocker les grains"], "correctAnswer": 1, "explanation": "Les racines captent l'eau et les minéraux du sol." },
            { "question": "La production initiale de matière organique a lieu :", "options": ["Dans les racines", "Dans les grains", "Dans les feuilles", "Dans le sol"], "correctAnswer": 2, "explanation": "C'est la photosynthèse dans les feuilles qui produit les sucres." },
            { "question": "La production de matière organique nécessite :", "options": ["Uniquement de l'eau", "De la lumière, eau, minéraux et CO2", "De l'ombre", "De la sève élaborée"], "correctAnswer": 1, "explanation": "Le processus autotrophe utilise l'énergie lumineuse et les minéraux." },
            { "question": "La sève élaborée transporte la matière organique :", "options": ["Des racines vers les feuilles", "Des feuilles vers les autres organes", "De l'air vers le sol", "Uniquement vers les grains"], "correctAnswer": 1, "explanation": "La sève élaborée distribue les sucres produits par les feuilles au reste de la plante." }
        ],
        "editorial": [
            {
                "question": "À partir du document 2, indiquer la relation entre le passage des engins agricoles et la compaction du sol, en justifiant à l’aide de données chiffrées.",
                "answerKey": "Le passage fréquent des engins compacte (tasse) le sol. Dans la zone 1 (passages fréquents), la compaction est de 2100 g/cm², soit le double de la zone 2 (1055 g/cm²) où les passages sont rares.",
                "gradingScale": "3 points",
                "docRef": "Document 2"
            },
            {
                "question": "Comparer la surface totale des racines dans les deux sols au 9ème jour.",
                "answerKey": "Au 9ème jour, la surface racinaire sur sol non compacté est d'environ 150 cm², alors qu'elle n'est que de 50 cm² sur sol compacté. Elle est 3 fois plus petite.",
                "gradingScale": "3 points",
                "docRef": "Document 3"
            },
            {
                "question": "[ENTRAÎNEMENT GRAPHIQUE] À l’aide du document 3, comparez la surface des racines entre un sol compacté et un sol non compacté au 9ème jour. Quel lien faites-vous avec l'absorption de l'eau ?",
                "answerKey": "D'après les données du graphique, la surface racinaire en sol normal est de 150 cm², contre seulement 50 cm² en sol compacté. Comme les racines absorbent l'eau (Doc 1), un sol tassé réduit par 3 la capacité de la plante à puiser ses ressources.",
                "gradingScale": "6 points",
                "docRef": "Documents 1 and 3",
                "rubricLevels": {
                    "n1": "L'élève cite des données fausses ou n'en cite aucune.",
                    "n2": "L'élève voit que le sol tassé réduit les racines mais sans chiffres ou sans unités.",
                    "n3": "L'élève donne les chiffres (150 vs 50) mais ne cite pas l'unité (cm²) ou le lien avec l'absorption.",
                    "n4": "L'élève fait un lien exact, cite les données chiffrées et les unités pour chaque axe (Non compacté : 150 cm², Compacté : 50 cm²)."
                }
            },
        ]
    },
    {
        "id": "23GENSCAA1",
        "sourceFile": "2023 asie.pdf",
        "sourcePage": 1,
        "pageImage": "/documents/2023_asie_pdf_p1.jpg",
        "allPages": Array.from({ length: 10 }, (_, i) => `/documents/2023_asie_pdf_p${i + 1}.jpg`),
        "theme": "Le Chili, une région sismique",
        "documents": [
            { "type": "carte", "description": "Répartition des séismes" },
            { "type": "carte", "description": "Limites de plaques lithosphériques" },
            { "type": "GPS", "description": "Mouvement des plaques lithosphériques" },
            { "type": "modèle", "description": "Modèle pour comprendre l’origine d’un séisme" },
            { "type": "schéma", "description": "Tectonique des plaques région de Coquimbo" }
        ],
        "mcqs": [
            { "question": "D’après le document 3, dans la région de Coquimbo, les plaques tectoniques :", "options": ["S'écartent", "Se rapprochent (convergence)", "Restent immobiles", "Se transforment en vapeur"], "correctAnswer": 1, "explanation": "Les stations GPS montrent des vecteurs de déplacement allant l'un vers l'autre." },
            { "question": "D’après le document 4, les vibrations enregistrées sont dues :", "options": ["Au vent", "À la rupture brutale de la plaque sous les contraintes", "Au bruit du serre-joint", "À l'eau"], "correctAnswer": 1, "explanation": "Le séisme correspond au relâchement brutal d'énergie lors de la rupture des roches." },
            { "question": "Que représentent les forces exercées par le serre-joint dans la réalité ?", "options": ["La météo", "Les marées", "Des contraintes de convergence exercées sur la lithosphère", "Le soleil"], "correctAnswer": 2, "explanation": "Le serre-joint simule la compression exercée par le mouvement des plaques." }
        ],
        "editorial": [
            {
                "question": "À partir du document 2 et des connaissances, expliquer pourquoi il existe de nombreux séismes dans la région de Coquimbo.",
                "answerKey": "Cette région est située à la limite entre la plaque Nazca et la plaque Sud-Américaine, dans une zone de subduction active, contexte propice à une forte sismicité.",
                "gradingScale": "6 points",
                "docRef": "Document 2"
            },
            {
                "question": "À l’aide de l’ensemble des documents, expliquer l’enchaînement des évènements à l’origine des séismes dans la région de Coquimbo.",
                "answerKey": "Le mouvement des plaques Nazca et Sud-Américaine crée des contraintes de compression. L'énergie s'accumule le long de la faille jusqu'au seuil de rupture des roches au foyer. Cette rupture brutale libère l'énergie sous forme d'ondes sismiques créant des secousses en surface.",
                "gradingScale": "10 points",
                "docRef": "Synthèse Documents 1-5"
            }
        ]
    }
];

interface QuizState {
    questionBank: QuestionBankItem[];
    importContent: (items: QuestionBankItem[]) => void;
    deleteContent: (id: string) => void;
    resetBank: () => void;
    activeTheme: string | null;
    setActiveTheme: (theme: string | null) => void;
}

export const useQuizStore = create<QuizState>()(
    persist(
        (set) => ({
            questionBank: PRELOADED_DATA,

            importContent: (items) => set((state) => {
                const existingIds = new Set(state.questionBank.map(i => i.id));
                const newItems = items.filter(i => !existingIds.has(i.id));
                return { questionBank: [...state.questionBank, ...newItems] };
            }),

            deleteContent: (id) => set((state) => ({
                questionBank: state.questionBank.filter(i => i.id !== id)
            })),

            resetBank: () => set({ questionBank: PRELOADED_DATA }),

            activeTheme: null,
            setActiveTheme: (theme) => set({ activeTheme: theme }),
        }),
        {
            name: 'quiz-storage-v5', // Universal Guidance & Documentation references
            version: 5
        }
    )
);
