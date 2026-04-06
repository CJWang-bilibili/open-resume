import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { createDefaultResume } from "@/lib/resume-defaults"
import { nanoid } from "nanoid"

export async function GET() {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const resumes = await prisma.resume.findMany({
    where: { userId: session.user.id },
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      title: true,
      templateId: true,
      themeColor: true,
      isPublic: true,
      createdAt: true,
      updatedAt: true,
    },
  })

  return NextResponse.json(resumes)
}

export async function POST() {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const defaults = createDefaultResume(session.user.id)

  const resume = await prisma.resume.create({
    data: {
      userId: session.user.id,
      title: defaults.title,
      templateId: defaults.templateId,
      themeColor: defaults.themeColor,
      modules: JSON.parse(JSON.stringify(defaults.modules)),
      isPublic: false,
    },
  })

  return NextResponse.json(resume, { status: 201 })
}
