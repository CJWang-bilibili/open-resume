"use client"

import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { useResumeStore } from "@/store/resume-store"
import type { ResumeModule } from "@/types/resume"
import { GripVertical, Eye, EyeOff, ChevronDown, ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { ModuleEditor } from "./ModuleEditor"
import { cn } from "@/lib/utils"

interface Props {
  module: ResumeModule
}

export function SortableModuleItem({ module }: Props) {
  const { toggleModuleVisibility, selectedModuleId, setSelectedModule } = useResumeStore()
  const [open, setOpen] = useState(false)

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: module.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  function toggleOpen() {
    setOpen((o) => !o)
    setSelectedModule(open ? null : module.id)
  }

  return (
    <div ref={setNodeRef} style={style} className={cn("group", isDragging && "z-50")}>
      {/* Header row */}
      <div className={cn(
        "flex items-center gap-2 px-3 py-2.5 hover:bg-slate-50 transition-colors",
        open && "bg-slate-50"
      )}>
        <button {...attributes} {...listeners} className="cursor-grab text-slate-300 hover:text-slate-500 shrink-0">
          <GripVertical className="h-4 w-4" />
        </button>

        <button
          className="flex-1 text-left text-sm font-medium truncate"
          onClick={toggleOpen}
        >
          {module.title}
        </button>

        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6"
            onClick={(e) => { e.stopPropagation(); toggleModuleVisibility(module.id) }}
            title={module.visible ? "隐藏模块" : "显示模块"}
          >
            {module.visible
              ? <Eye className="h-3.5 w-3.5 text-slate-500" />
              : <EyeOff className="h-3.5 w-3.5 text-slate-400" />}
          </Button>
          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={toggleOpen}>
            {open ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </Button>
        </div>
      </div>

      {/* Expanded editor */}
      {open && (
        <div className="px-3 pb-3 border-t bg-slate-50/50">
          <ModuleEditor module={module} />
        </div>
      )}
    </div>
  )
}
