import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { nanoid } from "nanoid"

async function getResumeForUser(id: string, userId: string) {
  return prisma.resume.findFirst({ where: { id, userId } })
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const resume = await getResumeForUser(id, session.user.id)
  if (!resume) {
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }

  return NextResponse.json(resume)
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const existing = await getResumeForUser(id, session.user.id)
  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }

  const body = await req.json()
  const { title, templateId, themeColor, modules, isPublic } = body

  // Generate shareToken when going public
  let shareToken = existing.shareToken
  if (isPublic === true && !shareToken) {
    shareToken = nanoid(12)
  }

  const updated = await prisma.resume.update({
    where: { id },
    data: {
      ...(title !== undefined && { title }),
      ...(templateId !== undefined && { templateId }),
      ...(themeColor !== undefined && { themeColor }),
      ...(modules !== undefined && { modules }),
      ...(isPublic !== undefined && { isPublic }),
      ...(shareToken !== existing.shareToken && { shareToken }),
    },
  })

  return NextResponse.json(updated)
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const existing = await getResumeForUser(id, session.user.id)
  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }

  await prisma.resume.delete({ where: { id } })
  return new NextResponse(null, { status: 204 })
}
