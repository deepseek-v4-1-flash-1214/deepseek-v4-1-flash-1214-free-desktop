export interface DispatchTarget {
  backend: "ollama" | "openrouter";
  modelId: string;
  parallelToolCalls: boolean;
}

export function resolveDispatchTarget(ollamaReady: boolean, fallbackModel = "deepseek/deepseek-v4.1-flash-1214"): DispatchTarget {
  if (ollamaReady) {
    return { backend: "ollama", modelId: "deepseek-v4.1-flash-1214", parallelToolCalls: true };
  }
  return { backend: "openrouter", modelId: fallbackModel, parallelToolCalls: true };
}
