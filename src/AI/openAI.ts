export async function askOpenAI(
  question: string
): Promise<string> {

  return `🤖 GPT n'est pas encore connecté.

Question :

${question}

BRAIN utilisera GPT lorsque nous connecterons l'API OpenAI.`;

}