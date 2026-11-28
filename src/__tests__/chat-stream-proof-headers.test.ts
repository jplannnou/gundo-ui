import { afterEach, expect, it, vi } from 'vitest';
import { ChatClient } from '../widget/chat-client';

afterEach(() => vi.unstubAllGlobals());

it('only attaches the host proof to the active message stream', async () => {
  const fetchMock = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(new Response(null, { status: 503 }))
    .mockResolvedValueOnce(
      new Response(JSON.stringify({ session: null, messages: [] })),
    );
  vi.stubGlobal('fetch', fetchMock);
  const client = new ChatClient({
    apiBaseUrl: 'https://engine.example.test',
    getToken: async () => 'synthetic-token',
    getStreamProofHeaders: async () => ({
      'X-Firebase-AppCheck': 'synthetic-app-check',
      'X-Gundo-Tenant-Context': 'synthetic-context',
    }),
  });

  await client.stream({ message: 'hola' }).next();
  await client.history();

  const calls = fetchMock.mock.calls as Array<
    [RequestInfo | URL, RequestInit | undefined]
  >;
  const streamHeaders = new Headers(calls[0][1]?.headers);
  expect(streamHeaders.get('X-Firebase-AppCheck')).toBe('synthetic-app-check');
  expect(streamHeaders.get('X-Gundo-Tenant-Context')).toBe('synthetic-context');
  expect(calls[0][1]?.redirect).toBe('error');
  const historyHeaders = new Headers(calls[1][1]?.headers);
  expect(historyHeaders.has('X-Firebase-AppCheck')).toBe(false);
  expect(historyHeaders.has('X-Gundo-Tenant-Context')).toBe(false);
});

it('does not manufacture a proof when the host has none', async () => {
  const fetchMock = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(new Response(null, { status: 503 }));
  vi.stubGlobal('fetch', fetchMock);
  const client = new ChatClient({
    apiBaseUrl: 'https://engine.example.test',
    getToken: async () => 'synthetic-token',
    getStreamProofHeaders: async () => ({}),
  });

  await client.stream({ message: 'hola' }).next();

  const calls = fetchMock.mock.calls as Array<
    [RequestInfo | URL, RequestInit | undefined]
  >;
  const headers = new Headers(calls[0][1]?.headers);
  expect(headers.has('X-Firebase-AppCheck')).toBe(false);
  expect(headers.has('X-Gundo-Tenant-Context')).toBe(false);
});
