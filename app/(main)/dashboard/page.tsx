import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { FileText, Plus, LogOut, Clock } from "lucide-react"
import { signOut } from "@/lib/auth"
import { NewResumeButton } from "@/components/dashboard/NewResumeButton"
import { ResumeCard } from "@/components/dashboard/ResumeCard"

export default async function DashboardPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const resumes = await prisma.resume.findMany({
    where: { userId: session.user.id },
    orderBy: { updatedAt: "desc" },
  })

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 font-bold text-lg">
          <FileText className="h-5 w-5 text-indigo-600" />
          简历云
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground hidden sm:block">
            {session.user.name ?? session.user.email}
          </span>
          <form action={async () => { "use server"; await signOut({ redirectTo: "/" }) }}>
            <Button type="submit" variant="ghost" size="sm">
              <LogOut className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold">我的简历</h1>
            <p className="text-sm text-muted-foreground mt-1">共 {resumes.length} 份简历</p>
          </div>
          <NewResumeButton />
        </div>

        {resumes.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-indigo-50 flex items-center justify-center">
              <FileText className="h-8 w-8 text-indigo-400" />
            </div>
            <h3 className="font-semibold text-lg">还没有简历</h3>
            <p className="text-sm text-muted-foreground">点击「新建简历」开始创作</p>
            <NewResumeButton />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {resumes.map((resume) => (
              <ResumeCard key={resume.id} resume={resume} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
