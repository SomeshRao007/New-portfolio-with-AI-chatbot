import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseChatMessages } from './chat-request.ts';
import { MAX_HISTORY, MAX_MODEL_CHARS, MAX_USER_CHARS } from '../chat-config.ts';

const user = (text = 'hi') => ({ role: 'user', text });
const model = (text = 'hello') => ({ role: 'model', text });

test('accepts a valid conversation', () => {
  assert.deepEqual(parseChatMessages({ messages: [model(), user()] }), [model(), user()]);
});
test('rejects empty', () => assert.equal(parseChatMessages({ messages: [] }), null));
test('rejects too many', () => {
  const messages = Array.from({ length: MAX_HISTORY + 1 }, () => user());
  assert.equal(parseChatMessages({ messages }), null);
});
test('rejects a bad role', () => assert.equal(parseChatMessages({ messages: [{ role: 'system', text: 'x' }] }), null));
test('rejects too-long user text', () => {
  assert.equal(parseChatMessages({ messages: [user('a'.repeat(MAX_USER_CHARS + 1))] }), null);
});
test('rejects when the last message is not from the user', () => {
  assert.equal(parseChatMessages({ messages: [user(), model()] }), null);
});
test('rejects non-object bodies', () => {
  for (const body of [null, undefined, 'x', 42, [], { messages: 'x' }, { messages: [null] }]) {
    assert.equal(parseChatMessages(body), null);
  }
});
test('rejects non-string text', () => {
  assert.equal(parseChatMessages({ messages: [{ role: 'user', text: 5 }] }), null);
});
test('rejects too-long model text', () => {
  assert.equal(parseChatMessages({ messages: [model('a'.repeat(MAX_MODEL_CHARS + 1)), user()] }), null);
});
