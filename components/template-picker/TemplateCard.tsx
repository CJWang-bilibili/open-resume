"use client"

import type { TemplateId } from "@/types/resume"
import { cn } from "@/lib/utils"
import { Check } from "lucide-react"

interface Props {
  template: { id: TemplateId; name: string; desc: string; bg: string }
  selected: boolean
  themeColor: string
  onSelect: () => void
}

export function TemplateCard({ template, selected, themeColor, onSelect }: Props) {
  return (
    <button
      onClick={onSelect}
      className={cn(
        "rounded-lg border-2 overflow-hidden text-left transition-all hover:shadow-md",
        selected ? "border-current shadow-md" : "border-gray-200 hover:border-gray-300"
      )}
      style={selected ? { borderColor: themeColor } : undefined}
    >
      {/* Mini preview */}
      <div className={cn("h-24 w-full relative flex items-center justify-center", template.bg)}>
        {/* Simulate resume lines */}
        <div className="w-3/4 space-y-1.5 px-3">
          <div className="h-2 rounded" style={{ backgroundColor: themeColor, width: "60%" }} />
          <div className="h-1 rounded bg-gray-200 w-4/5" />
          <div className="h-1 rounded bg-gray-200 w-3/5" />
          <div className="h-px bg-gray-200 w-full mt-2" />
          <div className="h-1 rounded bg-gray-200 w-full" />
          <div className="h-1 rounded bg-gray-200 w-4/5" />
        </div>
        {selected && (
          <div
            className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full flex items-center justify-center"
            style={{ backgroundColor: themeColor }}
          >
            <Check className="h-3 w-3 text-white" />
          </div>
        )}
      </div>
      <div className="px-3 py-2 bg-white">
        <p className="text-xs font-semibold">{template.name}</p>
        <p className="text-[10px] text-gray-400 mt-0.5">{template.desc}</p>
      </div>
    </button>
  )
}
