"use client"

import { useResumeStore } from "@/store/resume-store"
import type { ResumeModule, CustomItem } from "@/types/resume"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Plus, Trash2 } from "lucide-react"
import { nanoid } from "nanoid"

interface Props { module: ResumeModule }

export function CustomModule({ module }: Props) {
  const { updateModule } = useResumeStore()
  const items: CustomItem[] = (module.data.items as CustomItem[]) ?? []

  function update(newItems: CustomItem[]) { updateModule(module.id, { items: newItems }) }
  function addItem() { update([...items, { id: nanoid(), title: "", content: "" }]) }
  function removeItem(id: string) { update(items.filter((i) => i.id !== id)) }
  function updateItem(id: string, patch: Partial<CustomItem>) { update(items.map((i) => (i.id === id ? { ...i, ...patch } : i))) }

  return (
    <div className="pt-3 space-y-4">
      {items.map((item, idx) => (
        <div key={item.id} className="border rounded-lg p-3 space-y-2.5 bg-white">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">条目 {idx + 1}</span>
            <Button variant="ghost" size="icon" className="h-6 w-6 text-destructive" onClick={() => removeItem(item.id)}>
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>
          <div className="space-y-1">
            <Label className="text-xs">标题</Label>
            <Input placeholder="自定义标题" value={item.title} onChange={(e) => updateItem(item.id, { title: e.target.value })} />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">内容</Label>
            <Textarea placeholder="自定义内容..." rows={3} value={item.content} onChange={(e) => updateItem(item.id, { content: e.target.value })} />
          </div>
        </div>
      ))}
      <Button variant="outline" size="sm" className="w-full gap-1.5 text-xs" onClick={addItem}>
        <Plus className="h-3.5 w-3.5" /> 添加条目
      </Button>
    </div>
  )
}
