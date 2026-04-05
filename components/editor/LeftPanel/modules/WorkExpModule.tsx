"use client"

import { useResumeStore } from "@/store/resume-store"
import type { ResumeModule, WorkExpItem } from "@/types/resume"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Plus, Trash2 } from "lucide-react"
import { nanoid } from "nanoid"

interface Props { module: ResumeModule }

export function WorkExpModule({ module }: Props) {
  const { updateModule } = useResumeStore()
  const items: WorkExpItem[] = (module.data.items as WorkExpItem[]) ?? []

  function update(newItems: WorkExpItem[]) {
    updateModule(module.id, { items: newItems })
  }

  function addItem() {
    update([...items, { id: nanoid(), company: "", position: "", startDate: "", endDate: "", description: "" }])
  }

  function removeItem(id: string) {
    update(items.filter((i) => i.id !== id))
  }

  function updateItem(id: string, patch: Partial<WorkExpItem>) {
    update(items.map((i) => (i.id === id ? { ...i, ...patch } : i)))
  }

  return (
    <div className="pt-3 space-y-4">
      {items.map((item, idx) => (
        <div key={item.id} className="border rounded-lg p-3 space-y-2.5 bg-white">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">经历 {idx + 1}</span>
            <Button variant="ghost" size="icon" className="h-6 w-6 text-destructive" onClick={() => removeItem(item.id)}>
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <Label className="text-xs">公司名称</Label>
              <Input placeholder="字节跳动" value={item.company} onChange={(e) => updateItem(item.id, { company: e.target.value })} />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">职位</Label>
              <Input placeholder="前端工程师" value={item.position} onChange={(e) => updateItem(item.id, { position: e.target.value })} />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">开始时间</Label>
              <Input placeholder="2022.03" value={item.startDate} onChange={(e) => updateItem(item.id, { startDate: e.target.value })} />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">结束时间</Label>
              <Input placeholder="至今" value={item.endDate} onChange={(e) => updateItem(item.id, { endDate: e.target.value })} />
            </div>
          </div>
          <div className="space-y-1">
            <Label className="text-xs">工作描述</Label>
            <Textarea placeholder="描述主要职责与成果..." rows={4} value={item.description} onChange={(e) => updateItem(item.id, { description: e.target.value })} />
          </div>
        </div>
      ))}
      <Button variant="outline" size="sm" className="w-full gap-1.5 text-xs" onClick={addItem}>
        <Plus className="h-3.5 w-3.5" /> 添加工作经历
      </Button>
    </div>
  )
}
