/**
 * Perplexity LLM Provider types
 *
 * Perplexity uses an OpenAI-compatible API at api.perplexity.ai
 */
import type { z } from "zod";
import * as PerplexityAPI from "./api";
import * as PerplexityMessages from "./messages";
import * as PerplexityTools from "./tools";

namespace Perplexity {
  export const API = PerplexityAPI;
  export const Messages = PerplexityMessages.Messages;
  export const Tools = PerplexityTools.Tools;

  export namespace Types {
    export type ChatCompletionRequest = z.infer<
      typeof PerplexityAPI.ChatCompletionRequestSchema
    >;
    export type ChatCompletionResponse = z.infer<
      typeof PerplexityAPI.ChatCompletionResponseSchema
    >;
    export type ChatCompletionsHeaders = z.infer<
      typeof PerplexityAPI.ChatCompletionsHeadersSchema
    >;
  }
}

export default Perplexity;
