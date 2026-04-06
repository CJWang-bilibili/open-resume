"use client"

import { useAIQuota } from "@/hooks/useAIQuota"
import { Button } from "@/components/ui/button"
import { Sparkles, Lock } from "lucide-react"

// AI Assist panel — UI placeholder, logic implemented when AI feature is activated
export function AIAssistPanel() {
  const { canUseAI } = useAIQuota()

  return (
    <div className="border rounded-xl p-4 bg-gradient-to-br from-indigo-50 to-purple-50 space-y-3">
      <div className="flex items-center gap-2 text-sm font-semibold text-indigo-700">
        <Sparkles className="h-4 w-4" />
        AI 智能优化
      </div>

      {canUseAI ? (
        <Button size="sm" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs">
          <Sparkles className="h-3.5 w-3.5 mr-1.5" />
          分析简历，获取建议
        </Button>
      ) : (
        <div className="space-y-2">
          <p className="text-xs text-gray-600 leading-relaxed">
            AI 会分析你的简历内容，针对目标岗位提供专业的优化建议，提升简历竞争力。
          </p>
          <div className="flex items-center gap-1.5 text-xs text-amber-600 bg-amber-50 rounded-lg p-2">
            <Lock className="h-3.5 w-3.5 shrink-0" />
            会员专属功能，即将开放
          </div>
        </div>
      )}
    </div>
  )
}
