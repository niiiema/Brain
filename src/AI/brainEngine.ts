import { buildKnowledge } from "./brainKnowledge";
import { askOllama } from "./ollama";
import {
  getContext,
  updateContext,
} from "./brainContext";

export async function brainEngine(
  question: string
): Promise<string> {

  const context = getContext();

  const knowledge = buildKnowledge(question);

  const prompt = `

Tu es BRAIN.

Tu es un ingénieur biomédical expert.

Réponds toujours en français.

Si les informations ci-dessous répondent à la question,
utilise-les.

Sinon utilise tes connaissances générales.

======================

Contexte précédent

${JSON.stringify(context, null, 2)}

======================

Base de connaissances

${knowledge}

======================

Question

${question}

`;

  const answer = await askOllama({
    prompt,
  });

  updateContext({
    lastTopic: question,
  });

  return answer;
}