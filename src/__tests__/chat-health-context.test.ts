/// <reference types="vite/client" />
import { describe, it, expect } from 'vitest';
import { ChatClient } from '../widget/chat-client';

// `ChatHealthContext` is only a type: `buildFormData` is the allow list that
// decides what is sent. This test ties the two, reading the fields from source.
const SOURCE = import.meta.glob('../widget/chat-client.ts', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

/** Fields whose name on the wire differs from the one in the context. */
const WIRE_NAMES: Record<string, string> = { includeLocalPlanDate: 'planDate' };

function contextFields(): Array<{ name: string; type: string }> {
  const source = Object.values(SOURCE)[0] ?? '';
  const start = source.indexOf('export interface ChatHealthContext {');
  expect(start).toBeGreaterThan(-1);
  const body = source.slice(start, source.indexOf('\n}', start));
  return [...body.matchAll(/^ {2}(\w+)\?: (.+);\r?$/gm)].map((m) => ({
    name: m[1],
    type: m[2],
  }));
}

function sample(type: string): unknown {
  if (type.endsWith('[]')) return ['x'];
  if (type === 'number') return 1;
  if (type === 'boolean') return true;
  if (type.startsWith('Record<')) return { k: 'v' };
  return 'x';
}

function build(params: Record<string, unknown>): FormData {
  const client = new ChatClient({
    apiBaseUrl: 'https://example.invalid',
    getToken: async () => null,
  });
  return (
    client as unknown as {
      buildFormData: (p: Record<string, unknown>) => FormData;
    }
  ).buildFormData({ message: 'hi', ...params });
}

describe('every field of the chat context is sent', () => {
  const fields = contextFields();

  it('reads the fields from the source', () => {
    expect(fields.map((f) => f.name)).toEqual(
      expect.arrayContaining(['activePlanSummary', 'hasBloodTest']),
    );
  });

  it.each(fields)('$name is in the FormData', ({ name, type }) => {
    expect(build({ [name]: sample(type) }).has(WIRE_NAMES[name] ?? name)).toBe(true);
  });

  it('omits the test flags when false or absent', () => {
    const absent = build({});
    const no = build({
      hasBloodTest: false,
      hasMicrobiotaTest: false,
      hasNutrigeneticTest: false,
    });
    for (const key of ['hasBloodTest', 'hasMicrobiotaTest', 'hasNutrigeneticTest']) {
      expect(absent.has(key)).toBe(false);
      expect(no.has(key)).toBe(false);
    }
  });
});
