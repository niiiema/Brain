const MODEL = "phi3:mini";

export async function askOllama({
  prompt,
}: {
  prompt: string;
}) {

  const response = await fetch(
    "http://127.0.0.1:11434/api/generate",
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        model: MODEL,
        prompt,
        stream: false,
      }),
    }
  );

  const text = await response.text();

  console.log(text);

  return text;

}