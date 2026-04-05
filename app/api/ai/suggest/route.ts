import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

// Reserved AI endpoint — requires Pro membership
export async function POST(_req: Request) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { membershipTier: true, aiQuotaUsed: true, aiQuotaLimit: true },
  })

  if (!user || user.membershipTier === "free") {
    return NextResponse.json(
      { error: "此功能仅对会员开放，请升级后使用" },
      { status: 403 }
    )
  }

  if (user.aiQuotaUsed >= user.aiQuotaLimit) {
    return NextResponse.json(
      { error: "本月AI使用次数已达上限" },
      { status: 429 }
    )
  }

  // TODO: implement when AI feature is activated
  // const body = await req.json()
  // const client = createAIClient()
  // const suggestions = await client.suggest(body)
  // await prisma.user.update({ where: { id: session.user.id }, data: { aiQuotaUsed: { increment: 1 } } })
  // return NextResponse.json(suggestions)

  return NextResponse.json(
    { error: "AI功能即将开放，敬请期待" },
    { status: 503 }
  )
}
