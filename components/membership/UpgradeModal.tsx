"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Sparkles, Check, Zap } from "lucide-react"

// Membership upgrade modal — placeholder UI for future payment integration
export function UpgradeModal({ children }: { children?: React.ReactNode }) {
  const [open, setOpen] = useState(false)

  const PRO_FEATURES = [
    "AI 智能简历分析与优化建议",
    "每月 50 次 AI 调用配额",
    "针对岗位 JD 定制化建议",
    "多版本简历管理",
    "优先客服支持",
  ]

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children ?? (
          <Button size="sm" className="gap-1.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs">
            <Sparkles className="h-3.5 w-3.5" />
            升级会员
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-indigo-600" />
            升级 Pro 会员
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 mt-2">
          <div className="rounded-xl border-2 border-indigo-200 p-4 bg-indigo-50 space-y-3">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-indigo-700">¥19</span>
              <span className="text-sm text-gray-500">/ 月</span>
            </div>
            <ul className="space-y-2">
              {PRO_FEATURES.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-gray-700">
                  <Check className="h-4 w-4 text-indigo-600 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white gap-2" disabled>
            <Zap className="h-4 w-4" />
            即将开放，敬请期待
          </Button>

          <p className="text-xs text-center text-gray-400">
            所有简历模板永久免费，AI 功能为可选增值服务
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}
