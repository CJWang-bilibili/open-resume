"use client"

import { useResumeStore } from "@/store/resume-store"
import type { ResumeModule } from "@/types/resume"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

interface Props { module: ResumeModule }

export function AdvantageModule({ module }: Props) {
  const { updateModule } = useResumeStore()
  const content = (module.data.content as string) ?? ""

  return (
    <div className="pt-3 space-y-2">
      <Label className="text-xs">个人优势描述</Label>
      <Textarea
        placeholder="简要描述你的核心竞争力，建议 100-200 字..."
        rows={6}
        value={content}
        onChange={(e) => updateModule(module.id, { content: e.target.value })}
      />
    </div>
  )
}
