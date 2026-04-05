import type { Resume } from "./resume"

export interface AISuggestion {
  moduleId: string
  field: string
  original: string
  suggested: string
  reason: string
}

export interface AIRequest {
  resumeData: Resume
  targetJob?: string
  provider: "openai" | "anthropic" | "qwen" | "zhipu"
}

export interface AIProvider {
  name: string
  suggest(request: AIRequest): Promise<AISuggestion[]>
}
