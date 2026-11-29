import { MAX_HISTORY, MAX_MODEL_CHARS, MAX_USER_CHARS } from '../chat-config.ts';

export type ChatTurn = { role: 'user' | 'model'; text: string };

export function parseChatMessages(body: unknown): ChatTurn[] | null {
  const messages = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(messages) || messages.length < 1 || messages.length > MAX_HISTORY) return null;

  const turns: ChatTurn[] = [];
  for (const m of messages) {
    const { role, text } = (m ?? {}) as Record<string, unknown>;
    if (role !== 'user' && role !== 'model') return null;
    if (typeof text !== 'string') return null;
    if (text.length > (role === 'user' ? MAX_USER_CHARS : MAX_MODEL_CHARS)) return null;
    turns.push({ role, text });
  }
  return turns.at(-1)?.role === 'user' ? turns : null;
}
