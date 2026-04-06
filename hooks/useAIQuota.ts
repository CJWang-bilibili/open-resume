"use client"

// Reserved hook for AI quota checking — implement when AI feature is activated
export function useAIQuota() {
  return {
    canUseAI: false,
    quotaUsed: 0,
    quotaLimit: 0,
    tier: "free" as const,
  }
}
