/**
 * Perplexity API types (OpenAI-compatible)
 *
 * Perplexity uses an OpenAI-compatible API, so we re-export OpenAI schemas.
 */
import {
  ChatCompletionRequestSchema,
  ChatCompletionsHeadersSchema,
  ChatCompletionResponseSchema as OpenAIChatCompletionResponseSchema,
} from "../openai/api";

export { ChatCompletionRequestSchema, ChatCompletionsHeadersSchema };

// Use passthrough to allow Perplexity-specific fields
export const ChatCompletionResponseSchema =
  OpenAIChatCompletionResponseSchema.passthrough();
