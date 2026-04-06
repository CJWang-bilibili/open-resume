import type { AIProvider, AIRequest, AISuggestion } from "@/types/ai"

// Placeholder AI provider — implement when AI feature is activated
class PlaceholderProvider implements AIProvider {
  name = "placeholder"

  async suggest(_request: AIRequest): Promise<AISuggestion[]> {
    throw new Error("AI功能尚未开放，请升级会员后使用")
  }
}

// Factory — swap provider by setting AI_PROVIDER env var
export function createAIClient(): AIProvider {
  const provider = process.env.AI_PROVIDER ?? "placeholder"

  switch (provider) {
    // Future: case "openai": return new OpenAIProvider()
    // Future: case "anthropic": return new AnthropicProvider()
    // Future: case "qwen": return new QwenProvider()
    // Future: case "zhipu": return new ZhipuProvider()
    default:
      return new PlaceholderProvider()
  }
}
