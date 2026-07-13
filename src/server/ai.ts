import OpenAI from "openai";
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
export async function generateReply(context: string): Promise<string> {
  const response = await openai.chat.completions.create({ model: "gpt-4", messages: [{ role: "system", content: "You are a helpful chat assistant." }, { role: "user", content: context }], max_tokens: 150 });
  return response.choices[0]?.message?.content || "I am not sure how to respond.";
}
export function detectLanguage(text: string): string {
  const langs: Record<string, RegExp[]> = { en: [/^the/i, /^i am/i, /^hello/i], es: [/^hola/i, /^como/i, /^gracias/i], fr: [/^bonjour/i, /^merci/i, /^s'il vous plait/i] };
  for (const [lang, patterns] of Object.entries(langs)) { if (patterns.some(p => p.test(text.trim()))) return lang; }
  return "unknown";
}
