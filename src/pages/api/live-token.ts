import type { APIRoute } from 'astro';
import { Modality } from '@google/genai';
import { LIVE_MODEL, VOICE_NAME } from '@/lib/chat-config';
import { ai, getSystemInstruction, isSameOrigin } from '@/lib/server/gemini';

export const prerender = false;

const json = (body: object, status: number) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

export const POST: APIRoute = async ({ request }) => {
  if (!isSameOrigin(request)) return json({ error: 'forbidden' }, 403);
  try {
    const now = Date.now();
    const token = await ai.authTokens.create({
      config: {
        uses: 1,
        expireTime: new Date(now + 10 * 60_000).toISOString(),
        newSessionExpireTime: new Date(now + 60_000).toISOString(),
        liveConnectConstraints: {
          model: LIVE_MODEL,
          config: {
            responseModalities: [Modality.AUDIO],
            speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: VOICE_NAME } } },
            systemInstruction: await getSystemInstruction(),
            inputAudioTranscription: {},
            outputAudioTranscription: {},
          },
        },
        lockAdditionalFields: [],
        httpOptions: { apiVersion: 'v1alpha' },
      },
    });
    return json({ token: token.name }, 200);
  } catch (err) {
    console.error('live token failed', err);
    return json({ error: 'unavailable' }, 502);
  }
};
