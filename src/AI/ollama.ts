const MODEL = "phi3:mini";

const URL = "http://127.0.0.1:11434/api/generate";

export interface OllamaRequest {
  prompt: string;
}

export async function askOllama({
  prompt,
}: OllamaRequest): Promise<string> {

  try {

    const response = await fetch(URL, {

      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({

        model: MODEL,

        prompt,

        stream: false,

      }),

    });

    if (!response.ok) {

      throw new Error(
        `Erreur ${response.status}`
      );

    }

    const data = await response.json();

    return data.response;

  } catch (error) {

    console.error(error);

    return "Impossible de contacter Phi-3.";

  }

}