import type { APIRoute } from 'astro';
import { TEXT_MODEL } from '@/lib/chat-config';
import { ai, getSystemInstruction, isSameOrigin } from '@/lib/server/gemini';
import { parseChatMessages } from '@/lib/server/chat-request';

export const prerender = false;

const json = (body: object, status: number) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

export const POST: APIRoute = async ({ request }) => {
  if (!isSameOrigin(request)) return json({ error: 'forbidden' }, 403);
  const messages = parseChatMessages(await request.json().catch(() => null));
  if (!messages) return json({ error: 'bad_request' }, 400);
  try {
    const res = await ai.models.generateContent({
      model: TEXT_MODEL,
      contents: messages.map((m) => ({ role: m.role, parts: [{ text: m.text }] })),
      config: { systemInstruction: await getSystemInstruction(), maxOutputTokens: 800, thinkingConfig: { thinkingBudget: 0 } },
    });
    return res.text ? json({ text: res.text }, 200) : json({ error: 'unavailable' }, 502);
  } catch (err) {
    console.error('chat failed', err);
    return json({ error: 'unavailable' }, 502);
  }
};
