"use client"

import { useState } from "react"
import { useResumeStore } from "@/store/resume-store"
import type { TemplateId } from "@/types/resume"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { TemplateCard } from "./TemplateCard"
import { LayoutTemplate } from "lucide-react"

const TEMPLATES: { id: TemplateId; name: string; desc: string; bg: string }[] = [
  { id: "classic",  name: "经典",  desc: "简洁大气，适合大多数岗位",        bg: "bg-gray-50" },
  { id: "modern",   name: "现代",  desc: "彩色标题栏，卡片式布局",           bg: "bg-indigo-50" },
  { id: "geek",     name: "极客",  desc: "深色终端风格，适合技术岗位",       bg: "bg-gray-900" },
  { id: "minimal",  name: "简约",  desc: "极简留白，精致内敛",               bg: "bg-white" },
  { id: "creative", name: "创意",  desc: "彩色侧边栏双栏布局，个性突出",     bg: "bg-white" },
]

const COLORS = [
  "#4F46E5", "#0EA5E9", "#10B981", "#F59E0B",
  "#EF4444", "#8B5CF6", "#EC4899", "#14B8A6",
  "#F97316", "#64748B",
]

export function TemplatePicker() {
  const { resume, setTemplate, setThemeColor } = useResumeStore()
  const [open, setOpen] = useState(false)

  if (!resume) return null

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-1.5 text-xs">
          <LayoutTemplate className="h-3.5 w-3.5" />
          模板
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>选择简历模板</DialogTitle>
        </DialogHeader>

        {/* Color picker */}
        <div>
          <p className="text-xs text-muted-foreground mb-2">主题色</p>
          <div className="flex flex-wrap gap-2">
            {COLORS.map((c) => (
              <button
                key={c}
                onClick={() => setThemeColor(c)}
                className="w-6 h-6 rounded-full ring-offset-2 transition-all"
                style={{
                  backgroundColor: c,
                  outline: resume.themeColor === c ? `2px solid ${c}` : "none",
                  outlineOffset: 2,
                }}
              />
            ))}
            {/* Custom color */}
            <label className="w-6 h-6 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center cursor-pointer overflow-hidden" title="自定义颜色">
              <input
                type="color"
                className="opacity-0 absolute w-0 h-0"
                value={resume.themeColor}
                onChange={(e) => setThemeColor(e.target.value)}
              />
              <span className="text-gray-400 text-xs">+</span>
            </label>
          </div>
        </div>

        {/* Template grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-2">
          {TEMPLATES.map((t) => (
            <TemplateCard
              key={t.id}
              template={t}
              selected={resume.templateId === t.id}
              themeColor={resume.themeColor}
              onSelect={() => { setTemplate(t.id); setOpen(false) }}
            />
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
