"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { FileText, Pencil, Trash2, Loader2 } from "lucide-react"
import type { Resume as PrismaResume } from "@prisma/client"

interface Props {
  resume: PrismaResume
}

export function ResumeCard({ resume }: Props) {
  const router = useRouter()
  const [deleting, setDeleting] = useState(false)

  async function handleDelete(e: React.MouseEvent) {
    e.stopPropagation()
    if (!confirm(`确认删除「${resume.title}」吗？此操作不可撤销。`)) return
    setDeleting(true)
    await fetch(`/api/resumes/${resume.id}`, { method: "DELETE" })
    router.refresh()
  }

  return (
    <div
      className="bg-white rounded-xl border shadow-sm p-5 flex flex-col gap-4 hover:shadow-md transition-shadow cursor-pointer"
      onClick={() => router.push(`/editor/${resume.id}`)}
    >
      {/* Preview thumbnail placeholder */}
      <div
        className="h-32 rounded-lg flex items-center justify-center"
        style={{ backgroundColor: `${resume.themeColor}15` }}
      >
        <FileText className="h-10 w-10" style={{ color: resume.themeColor }} />
      </div>

      <div className="flex-1">
        <h3 className="font-semibold text-sm truncate">{resume.title}</h3>
        <p className="text-xs text-muted-foreground mt-0.5">
          {new Date(resume.updatedAt).toLocaleDateString("zh-CN")} 更新
        </p>
      </div>

      <div className="flex gap-2">
        <Button
          size="sm"
          variant="outline"
          className="flex-1 text-xs gap-1"
          onClick={(e) => { e.stopPropagation(); router.push(`/editor/${resume.id}`) }}
        >
          <Pencil className="h-3 w-3" /> 编辑
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="text-xs text-destructive hover:text-destructive"
          onClick={handleDelete}
          disabled={deleting}
        >
          {deleting ? <Loader2 className="h-3 w-3 animate-spin" /> : <Trash2 className="h-3 w-3" />}
        </Button>
      </div>
    </div>
  )
}
