"use client"

import { useResumeStore } from "@/store/resume-store"
import type { ResumeModule, EducationItem } from "@/types/resume"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Plus, Trash2 } from "lucide-react"
import { nanoid } from "nanoid"

interface Props { module: ResumeModule }

export function EducationModule({ module }: Props) {
  const { updateModule } = useResumeStore()
  const items: EducationItem[] = (module.data.items as EducationItem[]) ?? []

  function update(newItems: EducationItem[]) { updateModule(module.id, { items: newItems }) }
  function addItem() { update([...items, { id: nanoid(), school: "", major: "", degree: "", startDate: "", endDate: "" }]) }
  function removeItem(id: string) { update(items.filter((i) => i.id !== id)) }
  function updateItem(id: string, patch: Partial<EducationItem>) { update(items.map((i) => (i.id === id ? { ...i, ...patch } : i))) }

  return (
    <div className="pt-3 space-y-4">
      {items.map((item, idx) => (
        <div key={item.id} className="border rounded-lg p-3 space-y-2.5 bg-white">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">学历 {idx + 1}</span>
            <Button variant="ghost" size="icon" className="h-6 w-6 text-destructive" onClick={() => removeItem(item.id)}>
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <Label className="text-xs">学校名称</Label>
              <Input placeholder="清华大学" value={item.school} onChange={(e) => updateItem(item.id, { school: e.target.value })} />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">专业</Label>
              <Input placeholder="计算机科学" value={item.major} onChange={(e) => updateItem(item.id, { major: e.target.value })} />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">学历</Label>
              <Input placeholder="本科 / 硕士" value={item.degree} onChange={(e) => updateItem(item.id, { degree: e.target.value })} />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">GPA</Label>
              <Input placeholder="3.8/4.0" value={item.gpa ?? ""} onChange={(e) => updateItem(item.id, { gpa: e.target.value })} />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">开始时间</Label>
              <Input placeholder="2018.09" value={item.startDate} onChange={(e) => updateItem(item.id, { startDate: e.target.value })} />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">结束时间</Label>
              <Input placeholder="2022.06" value={item.endDate} onChange={(e) => updateItem(item.id, { endDate: e.target.value })} />
            </div>
          </div>
        </div>
      ))}
      <Button variant="outline" size="sm" className="w-full gap-1.5 text-xs" onClick={addItem}>
        <Plus className="h-3.5 w-3.5" /> 添加教育经历
      </Button>
    </div>
  )
}
