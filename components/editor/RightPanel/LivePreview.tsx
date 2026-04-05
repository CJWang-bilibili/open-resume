"use client"

import { useResumeStore } from "@/store/resume-store"
import { TemplateRenderer } from "@/components/templates/TemplateRenderer"

export function LivePreview() {
  const { resume } = useResumeStore()
  if (!resume) return null

  return (
    <div
      className="w-[794px] shadow-xl rounded overflow-hidden"
      style={{ minHeight: 1123 }}
    >
      <TemplateRenderer resume={resume} themeColor={resume.themeColor} />
    </div>
  )
}
