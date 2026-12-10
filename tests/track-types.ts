import { track } from '..';

// Small SDK-shaped declarations exercise the built package without SDK dependencies or API calls.
interface OpenAIClient {
  chat: {
    completions: {
      create(request: { model: string }): Promise<{ usage: { prompt_tokens: number } }>;
    };
  };
}

interface AnthropicClient {
  messages: {
    create(request: { model: string; max_tokens: number }): Promise<{ usage: { input_tokens: number } }>;
  };
}

declare const openai: OpenAIClient;
declare const anthropic: AnthropicClient;

const completions = track(openai, { project: 'demo' }).chat.completions;
const messages = track(anthropic).messages;

const completion: ReturnType<OpenAIClient['chat']['completions']['create']> = completions.create({ model: 'demo' });
const message: ReturnType<AnthropicClient['messages']['create']> = messages.create({ model: 'demo', max_tokens: 32 });

// @ts-expect-error The wrapped OpenAI method still requires a string model.
completions.create({ model: 123 });
// @ts-expect-error The wrapped Anthropic method still requires max_tokens.
messages.create({ model: 'demo' });
