import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function askAI(context, question) {
  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content:
          "You are a support assistant. Answer ONLY using the provided context. If the answer is not present, say you don't know.",
      },
      {
        role: "system",
        content: context,
      },
      {
        role: "user",
        content: question,
      },
    ],
    temperature: 0.2,
  });

  return response.choices[0].message.content;
}
