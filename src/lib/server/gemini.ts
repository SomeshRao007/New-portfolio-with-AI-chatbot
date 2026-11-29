import { GoogleGenAI } from '@google/genai';
import { GEMINI_API_KEY } from 'astro:env/server';
import { getCollection } from 'astro:content';
import { INITIAL_DATA, createChatbotSystemInstruction } from '@/constants';

// @google/genai 3.x defaults to v1, which rejects systemInstruction ("developer instruction").
export const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY, httpOptions: { apiVersion: 'v1beta' } });

let instruction: Promise<string> | undefined;

export function getSystemInstruction() {
  instruction ??= getCollection('projects').then((all) =>
    createChatbotSystemInstruction(
      INITIAL_DATA,
      all
        .sort((a, b) => a.data.order - b.data.order)
        // Drafts carry TODO notes and unreviewed text, so only published stories reach the model.
        .map(({ data, body }) => ({ title: data.title, description: data.description, story: data.draft ? undefined : body })),
    ),
  ).catch((e) => {
    instruction = undefined;
    throw e;
  });
  return instruction;
}

// Blocks other websites from calling the API through visitors' browsers.
// It does not stop scripts (they can fake Origin); that is the WAF's job.
export function isSameOrigin(request: Request) {
  return request.headers.get('origin') === new URL(request.url).origin;
}
