"use client"

import { useResumeStore } from "@/store/resume-store"
import type { ResumeModule, SkillItem } from "@/types/resume"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Trash2, X } from "lucide-react"
import { nanoid } from "nanoid"
import { useState } from "react"

interface Props { module: ResumeModule }

export function SkillsModule({ module }: Props) {
  const { updateModule } = useResumeStore()
  const items: SkillItem[] = (module.data.items as SkillItem[]) ?? []
  const [skillInputs, setSkillInputs] = useState<Record<string, string>>({})

  function update(newItems: SkillItem[]) { updateModule(module.id, { items: newItems }) }
  function addCategory() { update([...items, { id: nanoid(), category: "", items: [] }]) }
  function removeCategory(id: string) { update(items.filter((i) => i.id !== id)) }
  function updateCategory(id: string, patch: Partial<SkillItem>) { update(items.map((i) => (i.id === id ? { ...i, ...patch } : i))) }

  function addSkill(category: SkillItem) {
    const val = (skillInputs[category.id] ?? "").trim()
    if (!val) return
    updateCategory(category.id, { items: [...category.items, val] })
    setSkillInputs((prev) => ({ ...prev, [category.id]: "" }))
  }

  function removeSkill(category: SkillItem, skill: string) {
    updateCategory(category.id, { items: category.items.filter((s) => s !== skill) })
  }

  return (
    <div className="pt-3 space-y-4">
      {items.map((cat) => (
        <div key={cat.id} className="border rounded-lg p-3 space-y-2.5 bg-white">
          <div className="flex items-center gap-2">
            <Input
              placeholder="分类名称（如：前端框架）"
              className="text-xs h-7 flex-1"
              value={cat.category}
              onChange={(e) => updateCategory(cat.id, { category: e.target.value })}
            />
            <Button variant="ghost" size="icon" className="h-7 w-7 shrink-0 text-destructive" onClick={() => removeCategory(cat.id)}>
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {cat.items.map((skill) => (
              <Badge key={skill} variant="secondary" className="gap-1 text-xs">
                {skill}
                <button onClick={() => removeSkill(cat, skill)}><X className="h-2.5 w-2.5" /></button>
              </Badge>
            ))}
          </div>
          <div className="flex gap-1.5">
            <Input
              placeholder="输入技能，回车添加"
              className="text-xs h-7"
              value={skillInputs[cat.id] ?? ""}
              onChange={(e) => setSkillInputs((prev) => ({ ...prev, [cat.id]: e.target.value }))}
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSkill(cat))}
            />
            <Button variant="outline" size="sm" className="h-7 text-xs shrink-0" onClick={() => addSkill(cat)}>
              <Plus className="h-3 w-3" />
            </Button>
          </div>
        </div>
      ))}
      <Button variant="outline" size="sm" className="w-full gap-1.5 text-xs" onClick={addCategory}>
        <Plus className="h-3.5 w-3.5" /> 添加技能分类
      </Button>
    </div>
  )
}
