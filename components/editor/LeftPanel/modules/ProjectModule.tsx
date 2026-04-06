"use client"

import { useResumeStore } from "@/store/resume-store"
import type { ResumeModule, ProjectItem } from "@/types/resume"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Trash2, X } from "lucide-react"
import { nanoid } from "nanoid"
import { useState } from "react"

interface Props { module: ResumeModule }

export function ProjectModule({ module }: Props) {
  const { updateModule } = useResumeStore()
  const items: ProjectItem[] = (module.data.items as ProjectItem[]) ?? []
  const [techInputs, setTechInputs] = useState<Record<string, string>>({})

  function update(newItems: ProjectItem[]) { updateModule(module.id, { items: newItems }) }
  function addItem() { update([...items, { id: nanoid(), name: "", role: "", startDate: "", endDate: "", techStack: [], description: "" }]) }
  function removeItem(id: string) { update(items.filter((i) => i.id !== id)) }
  function updateItem(id: string, patch: Partial<ProjectItem>) { update(items.map((i) => (i.id === id ? { ...i, ...patch } : i))) }

  function addTech(item: ProjectItem) {
    const val = (techInputs[item.id] ?? "").trim()
    if (!val) return
    updateItem(item.id, { techStack: [...item.techStack, val] })
    setTechInputs((prev) => ({ ...prev, [item.id]: "" }))
  }

  function removeTech(item: ProjectItem, tech: string) {
    updateItem(item.id, { techStack: item.techStack.filter((t) => t !== tech) })
  }

  return (
    <div className="pt-3 space-y-4">
      {items.map((item, idx) => (
        <div key={item.id} className="border rounded-lg p-3 space-y-2.5 bg-white">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">项目 {idx + 1}</span>
            <Button variant="ghost" size="icon" className="h-6 w-6 text-destructive" onClick={() => removeItem(item.id)}>
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="col-span-2 space-y-1">
              <Label className="text-xs">项目名称</Label>
              <Input placeholder="企业官网重构" value={item.name} onChange={(e) => updateItem(item.id, { name: e.target.value })} />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">担任角色</Label>
              <Input placeholder="前端负责人" value={item.role} onChange={(e) => updateItem(item.id, { role: e.target.value })} />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">项目链接</Label>
              <Input placeholder="https://..." value={item.link ?? ""} onChange={(e) => updateItem(item.id, { link: e.target.value })} />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">开始时间</Label>
              <Input placeholder="2023.06" value={item.startDate} onChange={(e) => updateItem(item.id, { startDate: e.target.value })} />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">结束时间</Label>
              <Input placeholder="至今" value={item.endDate} onChange={(e) => updateItem(item.id, { endDate: e.target.value })} />
            </div>
          </div>
          {/* Tech stack */}
          <div className="space-y-1.5">
            <Label className="text-xs">技术栈</Label>
            <div className="flex flex-wrap gap-1.5 mb-1.5">
              {item.techStack.map((t) => (
                <Badge key={t} variant="secondary" className="gap-1 text-xs">
                  {t}
                  <button onClick={() => removeTech(item, t)}><X className="h-2.5 w-2.5" /></button>
                </Badge>
              ))}
            </div>
            <div className="flex gap-1.5">
              <Input
                placeholder="React"
                className="text-xs h-7"
                value={techInputs[item.id] ?? ""}
                onChange={(e) => setTechInputs((prev) => ({ ...prev, [item.id]: e.target.value }))}
                onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTech(item))}
              />
              <Button variant="outline" size="sm" className="h-7 text-xs shrink-0" onClick={() => addTech(item)}>
                <Plus className="h-3 w-3" />
              </Button>
            </div>
          </div>
          <div className="space-y-1">
            <Label className="text-xs">项目描述</Label>
            <Textarea placeholder="描述项目背景、技术方案与成果..." rows={4} value={item.description} onChange={(e) => updateItem(item.id, { description: e.target.value })} />
          </div>
        </div>
      ))}
      <Button variant="outline" size="sm" className="w-full gap-1.5 text-xs" onClick={addItem}>
        <Plus className="h-3.5 w-3.5" /> 添加项目经历
      </Button>
    </div>
  )
}
