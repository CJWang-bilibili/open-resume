"use client"

import { useEffect } from "react"
import { useResumeStore } from "@/store/resume-store"
import { useAutoSave } from "@/hooks/useAutoSave"
import { ModuleList } from "@/components/editor/LeftPanel/ModuleList"
import { LivePreview } from "@/components/editor/RightPanel/LivePreview"
import { TemplatePicker } from "@/components/template-picker/TemplatePicker"
import { Button } from "@/components/ui/button"
import type { Resume } from "@/types/resume"
import { FileText, ArrowLeft, Check, Loader2, Download } from "lucide-react"
import Link from "next/link"

interface Props {
  resume: Resume
}

export function EditorLayout({ resume }: Props) {
  const { setResume, resume: storeResume, isDirty, isSaving } = useResumeStore()

  useEffect(() => {
    setResume(resume)
  }, [resume.id]) // eslint-disable-line react-hooks/exhaustive-deps

  useAutoSave(resume.id)

  if (!storeResume) return null

  async function handleExportPDF() {
    window.open(`/api/resumes/${resume.id}/export`, "_blank")
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {/* Top bar */}
      <header className="flex items-center justify-between px-4 py-2.5 border-b bg-white shrink-0 gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <Link href="/dashboard">
            <Button variant="ghost" size="icon" className="shrink-0">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div className="flex items-center gap-1.5 text-sm font-medium truncate">
            <FileText className="h-4 w-4 text-indigo-600 shrink-0" />
            <span className="truncate">{storeResume.title}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Save status */}
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            {isSaving ? (
              <><Loader2 className="h-3 w-3 animate-spin" /> 保存中...</>
            ) : isDirty ? (
              "未保存"
            ) : (
              <><Check className="h-3 w-3 text-green-500" /> 已保存</>
            )}
          </span>

          <TemplatePicker />

          <Button size="sm" variant="outline" className="gap-1.5 text-xs" onClick={handleExportPDF}>
            <Download className="h-3.5 w-3.5" />
            导出 PDF
          </Button>
        </div>
      </header>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left panel */}
        <aside className="w-80 lg:w-96 border-r bg-white overflow-y-auto shrink-0">
          <ModuleList />
        </aside>

        {/* Right panel */}
        <main className="flex-1 bg-slate-100 overflow-y-auto p-6 flex justify-center">
          <LivePreview />
        </main>
      </div>
    </div>
  )
}
