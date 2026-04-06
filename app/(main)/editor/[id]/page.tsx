import { auth } from "@/lib/auth"
import { redirect, notFound } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { EditorLayout } from "@/components/editor/EditorLayout"
import type { Resume } from "@/types/resume"

interface Props {
  params: Promise<{ id: string }>
}

export default async function EditorPage({ params }: Props) {
  const { id } = await params
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const raw = await prisma.resume.findFirst({
    where: { id, userId: session.user.id },
  })
  if (!raw) notFound()

  // Serialize dates for client components
  const resume: Resume = {
    ...raw,
    templateId: raw.templateId as Resume["templateId"],
    modules: raw.modules as unknown as Resume["modules"],
    shareToken: raw.shareToken ?? undefined,
  }

  return <EditorLayout resume={resume} />
}
