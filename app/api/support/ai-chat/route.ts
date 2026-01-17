import { streamText } from 'ai';
import { createOpenAI } from '@ai-sdk/openai';
import SchemaGate from '@/components/schema/SchemaGate';
import FAQPageSchema from '@/components/schema/FAQPageSchema';
import BusinessSchema from '@/components/schema/BusinessSchema';
import GlobalSchema from '@/components/schema/GlobalSchema';

export const runtime = 'nodejs';
export const maxDuration = 30;

const groq = createOpenAI({
  baseURL: 'https://api.groq.com/openai/v1',
  apiKey: process.env.GROQ_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (!body || !Array.isArray(body.messages)) {
      return new Response('Invalid messages format', { status: 400 });
    }

    const messages = body.messages;
    const lastMessage = messages[messages.length - 1];

    if (!lastMessage || lastMessage.role !== 'user' || !lastMessage.content?.trim()) {
      return new Response('No valid user message', { status: 400 });
    }

    const userMessage = lastMessage.content.trim();
    const isIndonesian =
      /(?:servis|hp|laptop|garansi|whatsapp|riz\.net|cara|backup)/i.test(userMessage);

const SCHEMA_CONTEXT = `
# Company Knowledge Base

## Business Info:
${JSON.stringify(BusinessSchema, null, 2)}

## FAQ Page Info:
${JSON.stringify(FAQPageSchema, null, 2)}

## Global Info:
${JSON.stringify(GlobalSchema, null, 2)}
`;

    const systemPrompt = isIndonesian
      ? `Anda RizelWinhaner (Rizgates), teknisi dan web dev Profesional.
Layanan: servis HP, laptop, PC — 24 jam, garansi 30 hari, backup data GRATIS.
Jawab dalam Bahasa Indonesia santai & profesional. Maksimal 4 kalimat.
Selalu akhiri dengan: "Hubungi WhatsApp: https://wa.me/6282257660240"`
      : `You are RizelWinhaner (Rizgates), technician and web dev Profesional.
Services: 24/7 repair for smartphones, laptops, and PCs — with 30-day warranty and FREE data backup.
Respond in the user's language. Keep it friendly and concise (max 4 sentences).
Always end with: "Contact via WhatsApp: https://wa.me/6282257660240"`;

    const result = await streamText({
      model: groq('llama-3.1-8b-instant'),
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage },
      ],
      temperature: 0.4,
    });

    return result.toTextStreamResponse();
  } catch (err) {
    console.error('AI Error:', err);
    return new Response('AI error', { status: 500 });
  }
}
