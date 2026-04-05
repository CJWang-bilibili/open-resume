import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"
import { TemplateRenderer } from "@/components/templates/TemplateRenderer"
import type { Resume } from "@/types/resume"
import { FileText, Download } from "lucide-react"
import Link from "next/link"

interface Props {
  params: Promise<{ id: string }>
}

export default async function PreviewPage({ params }: Props) {
  const { id } = await params

  const raw = await prisma.resume.findFirst({
    where: { id, isPublic: true },
  })
  if (!raw) notFound()

  const resume: Resume = {
    ...raw,
    templateId: raw.templateId as Resume["templateId"],
    modules: raw.modules as unknown as Resume["modules"],
    shareToken: raw.shareToken ?? undefined,
  }

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Minimal top bar */}
      <header className="bg-white border-b px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-medium">
          <FileText className="h-4 w-4 text-indigo-600" />
          {raw.title}
        </div>
        <div className="flex items-center gap-3">
          <a
            href={`/api/resumes/${id}/export`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs border rounded-md px-3 py-1.5 hover:bg-slate-50 transition-colors"
          >
            <Download className="h-3.5 w-3.5" />
            导出 PDF
          </a>
          <Link href="/" className="text-xs text-muted-foreground hover:text-foreground">
            制作我的简历 →
          </Link>
        </div>
      </header>

      <div className="flex justify-center py-10 px-4">
        <div className="w-[794px] shadow-xl rounded overflow-hidden">
          <TemplateRenderer resume={resume} themeColor={resume.themeColor} />
        </div>
      </div>
    </div>
  )
}
