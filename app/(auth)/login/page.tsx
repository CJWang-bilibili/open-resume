import { signIn } from "@/lib/auth"
import { Button } from "@/components/ui/button"
import { FileText, GitBranch } from "lucide-react"
import Link from "next/link"

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-sm bg-white rounded-2xl border shadow-sm p-8 flex flex-col gap-6">
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <FileText className="h-6 w-6 text-indigo-600" />
            <span className="font-bold text-xl">简历云</span>
          </div>
          <p className="text-sm text-muted-foreground">登录后即可创建并管理你的简历</p>
        </div>

        <form
          action={async () => {
            "use server"
            await signIn("github", { redirectTo: "/dashboard" })
          }}
        >
          <Button type="submit" className="w-full gap-2" variant="outline">
            <GitBranch className="h-4 w-4" />
            使用 GitHub 登录
          </Button>
        </form>

        <p className="text-center text-xs text-muted-foreground">
          登录即代表同意{" "}
          <Link href="/" className="underline hover:text-foreground">服务条款</Link>
        </p>
      </div>
    </div>
  )
}
