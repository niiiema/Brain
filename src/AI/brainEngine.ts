import { buildKnowledge } from "./brainKnowledge";
import { askOllama } from "./ollama";
import {
  getContext,
  updateContext,
} from "./brainContext";

export async function brainEngine(
  question: string
): Promise<string> {

  // ==========================
  // Contexte de la conversation
  // ==========================

  const context = getContext();

  // ==========================
  // Connaissances BRAIN
  // ==========================

  const knowledge = buildKnowledge(question);

  // ==========================
  // Construction du prompt
  // ==========================

  const prompt = `

Tu es BRAIN.

Tu es un ingénieur biomédical expert.

Tu aides les ingénieurs biomédicaux,
les techniciens et les étudiants.

Réponds toujours en français.

Si des informations sont fournies dans la base
de connaissances ci-dessous, utilise-les en priorité.

Si la base ne contient pas la réponse,
utilise tes connaissances générales.

========================

Contexte précédent

${JSON.stringify(context, null, 2)}

========================

Base de connaissances

${knowledge}

========================

Question utilisateur

${question}

========================

Réponds de manière professionnelle,
claire,
structurée
et pédagogique.

`;

  // ==========================
  // Appel Ollama
  // ==========================

  const answer = await askOllama({

    prompt,

    temperature: 0.2,

  });

  // ==========================
  // Mise à jour du contexte
  // ==========================

  updateContext({

    lastTopic: question,

  });

  return answer;

}