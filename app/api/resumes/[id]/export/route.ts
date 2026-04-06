import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import type { Resume } from "@/types/resume"

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const session = await auth()

  const raw = session?.user?.id
    ? await prisma.resume.findFirst({ where: { id, userId: session.user.id } })
    : await prisma.resume.findFirst({ where: { id, isPublic: true } })

  if (!raw) {
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }

  const resume: Resume = {
    ...raw,
    templateId: raw.templateId as Resume["templateId"],
    modules: raw.modules as unknown as Resume["modules"],
    shareToken: raw.shareToken ?? undefined,
  }

  try {
    const { renderToBuffer } = await import("@react-pdf/renderer")
    const { ResumePDF } = await import("@/lib/pdf-generator")
    const React = (await import("react")).default

    const element = React.createElement(ResumePDF, { resume })
    const buffer = await renderToBuffer(element as Parameters<typeof renderToBuffer>[0])

    return new Response(new Uint8Array(buffer), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${encodeURIComponent(raw.title)}.pdf"`,
      },
    })
  } catch (err) {
    console.error("PDF generation error:", err)
    return NextResponse.json({ error: "PDF 生成失败" }, { status: 500 })
  }
}
