"use client"

import { useEffect, useRef } from "react"
import { useResumeStore } from "@/store/resume-store"

const DEBOUNCE_MS = 2000

export function useAutoSave(resumeId: string) {
  const { resume, isDirty, setIsSaving, markSaved } = useResumeStore()
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (!isDirty || !resume) return

    if (timerRef.current) clearTimeout(timerRef.current)

    timerRef.current = setTimeout(async () => {
      setIsSaving(true)
      try {
        await fetch(`/api/resumes/${resumeId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: resume.title,
            templateId: resume.templateId,
            themeColor: resume.themeColor,
            modules: resume.modules,
            isPublic: resume.isPublic,
          }),
        })
        markSaved()
      } catch (err) {
        console.error("Auto-save failed:", err)
        setIsSaving(false)
      }
    }, DEBOUNCE_MS)

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [isDirty, resume, resumeId, setIsSaving, markSaved])
}
