"use client"

import { useResumeStore } from "@/store/resume-store"
import type { ResumeModule, AwardItem } from "@/types/resume"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Plus, Trash2 } from "lucide-react"
import { nanoid } from "nanoid"

interface Props { module: ResumeModule }

export function AwardsModule({ module }: Props) {
  const { updateModule } = useResumeStore()
  const items: AwardItem[] = (module.data.items as AwardItem[]) ?? []

  function update(newItems: AwardItem[]) { updateModule(module.id, { items: newItems }) }
  function addItem() { update([...items, { id: nanoid(), title: "", date: "" }]) }
  function removeItem(id: string) { update(items.filter((i) => i.id !== id)) }
  function updateItem(id: string, patch: Partial<AwardItem>) { update(items.map((i) => (i.id === id ? { ...i, ...patch } : i))) }

  return (
    <div className="pt-3 space-y-4">
      {items.map((item, idx) => (
        <div key={item.id} className="border rounded-lg p-3 space-y-2.5 bg-white">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">奖项 {idx + 1}</span>
            <Button variant="ghost" size="icon" className="h-6 w-6 text-destructive" onClick={() => removeItem(item.id)}>
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="col-span-2 space-y-1">
              <Label className="text-xs">奖项名称</Label>
              <Input placeholder="全国大学生创新创业大赛一等奖" value={item.title} onChange={(e) => updateItem(item.id, { title: e.target.value })} />
            </div>
            <div className="col-span-2 space-y-1">
              <Label className="text-xs">获奖时间</Label>
              <Input placeholder="2022.11" value={item.date} onChange={(e) => updateItem(item.id, { date: e.target.value })} />
            </div>
          </div>
          <div className="space-y-1">
            <Label className="text-xs">描述（可选）</Label>
            <Textarea placeholder="简要介绍..." rows={2} value={item.description ?? ""} onChange={(e) => updateItem(item.id, { description: e.target.value })} />
          </div>
        </div>
      ))}
      <Button variant="outline" size="sm" className="w-full gap-1.5 text-xs" onClick={addItem}>
        <Plus className="h-3.5 w-3.5" /> 添加奖项
      </Button>
    </div>
  )
}
