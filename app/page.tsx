import Link from "next/link"
import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { Button } from "@/components/ui/button"
import { FileText, Zap, Download, Share2 } from "lucide-react"

export default async function HomePage() {
  const session = await auth()
  if (session?.user) redirect("/dashboard")

  return (
    <main className="flex flex-col min-h-screen">
      {/* Nav */}
      <nav className="border-b px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 font-bold text-lg">
          <FileText className="h-5 w-5 text-indigo-600" />
          简历云
        </div>
        <Link href="/login">
          <Button variant="outline" size="sm">登录</Button>
        </Link>
      </nav>

      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-6 py-24 gap-6">
        <span className="text-xs font-semibold tracking-widest text-indigo-600 uppercase">公益 · 免费 · 开源</span>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight max-w-2xl">
          打造你的<span className="text-indigo-600">完美简历</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-xl">
          多种精美模板、实时预览、一键导出 PDF。所有简历模板永久免费，帮助每一位求职者展现最好的自己。
        </p>
        <Link href="/login">
          <Button size="lg" className="mt-2 bg-indigo-600 hover:bg-indigo-700 text-white">
            免费开始制作
          </Button>
        </Link>
      </section>

      {/* Features */}
      <section className="border-t bg-slate-50 py-16 px-6">
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8 text-center">
          {[
            { icon: <Zap className="h-7 w-7 text-indigo-500 mx-auto mb-3" />, title: "实时预览", desc: "编辑内容同步反映在预览区，所见即所得" },
            { icon: <Download className="h-7 w-7 text-indigo-500 mx-auto mb-3" />, title: "PDF 导出", desc: "精准排版的 PDF，打印、投递两不误" },
            { icon: <Share2 className="h-7 w-7 text-indigo-500 mx-auto mb-3" />, title: "在线分享", desc: "生成公开链接，随时分享给 HR 或朋友" },
          ].map((f) => (
            <div key={f.title} className="rounded-xl border bg-white p-6 shadow-sm">
              {f.icon}
              <h3 className="font-semibold mb-1">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} 简历云 · 公益免费项目
      </footer>
    </main>
  )
}
