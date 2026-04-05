"use client"

import { useState } from "react"
import { useResumeStore } from "@/store/resume-store"
import type { ModuleType } from "@/types/resume"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Plus, Briefcase, GraduationCap, FolderKanban, Star, Trophy, StickyNote, User, Lightbulb } from "lucide-react"

const ALL_MODULES: { type: ModuleType; label: string; icon: React.ReactNode; desc: string }[] = [
  { type: "basicInfo",  label: "个人信息",  icon: <User className="h-5 w-5" />,         desc: "姓名、联系方式、求职意向" },
  { type: "advantage",  label: "个人优势",  icon: <Lightbulb className="h-5 w-5" />,    desc: "核心竞争力与自我介绍" },
  { type: "workExp",    label: "工作经历",  icon: <Briefcase className="h-5 w-5" />,    desc: "过往公司、职位与成果" },
  { type: "education",  label: "教育经历",  icon: <GraduationCap className="h-5 w-5" />, desc: "学校、专业与学历" },
  { type: "project",   label: "项目经历",  icon: <FolderKanban className="h-5 w-5" />, desc: "重要项目与技术方案" },
  { type: "skills",    label: "专业技能",  icon: <Star className="h-5 w-5" />,         desc: "技术栈与能力标签" },
  { type: "awards",    label: "荣誉奖项",  icon: <Trophy className="h-5 w-5" />,       desc: "获奖记录与荣誉" },
  { type: "custom",    label: "自定义模块", icon: <StickyNote className="h-5 w-5" />,   desc: "自由定义标题与内容" },
]

export function ModuleManager() {
  const { resume, addModule } = useResumeStore()
  const [open, setOpen] = useState(false)

  if (!resume) return null

  const existingTypes = resume.modules.map((m) => m.type)

  function handleAdd(type: ModuleType) {
    addModule(type)
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="h-7 w-7">
          <Plus className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>添加简历模块</DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-1 gap-2 mt-2">
          {ALL_MODULES.map((m) => {
            const isAdded = existingTypes.includes(m.type) && m.type !== "custom"
            return (
              <button
                key={m.type}
                disabled={isAdded}
                onClick={() => handleAdd(m.type)}
                className="flex items-center gap-3 p-3 rounded-lg border text-left hover:bg-slate-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <span className="text-indigo-600 shrink-0">{m.icon}</span>
                <div>
                  <div className="text-sm font-medium flex items-center gap-2">
                    {m.label}
                    {isAdded && <span className="text-xs text-muted-foreground font-normal">已添加</span>}
                  </div>
                  <div className="text-xs text-muted-foreground">{m.desc}</div>
                </div>
              </button>
            )
          })}
        </div>
      </DialogContent>
    </Dialog>
  )
}
