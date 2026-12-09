import { afterEach, expect, it, vi } from 'vitest';
import { sendAnthropicRequest, sendOpenAIRequest } from '../utils/apiProxy';
import type { ProviderConfig } from '../utils/apiProxy';

afterEach(() => vi.unstubAllGlobals());

it.each([sendAnthropicRequest, sendOpenAIRequest])('bounds MiniMax-M4 output at the request boundary', async (send) => {
  const fetch = vi.fn().mockResolvedValue(new Response('{}'));
  vi.stubGlobal('fetch', fetch);
  const provider: ProviderConfig = {
    id: 'minimax', name: 'MiniMax', base_url: 'https://api.minimax.io/v1',
    api_key: 'fixture', api_format: 'openai', enabled: true, models: [],
  };

  for (const [model, requested, expected] of [
    ['MiniMax-M4', 1_000_000, 262_144], ['MiniMax-M4', 512, 512], ['other-model', 1_000_000, 1_000_000],
  ] as const) {
    await send(provider, { model, messages: [], max_tokens: requested });
    expect(JSON.parse(fetch.mock.lastCall![1].body)).toMatchObject({ model, max_tokens: expected });
  }
});
