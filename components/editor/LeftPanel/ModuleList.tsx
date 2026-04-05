"use client"

import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core"
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable"
import { useResumeStore } from "@/store/resume-store"
import { SortableModuleItem } from "./SortableModuleItem"
import { ModuleManager } from "./ModuleManager"

export function ModuleList() {
  const { resume, reorderModules } = useResumeStore()
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  if (!resume) return null

  const sorted = [...resume.modules].sort((a, b) => a.order - b.order)

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (over && active.id !== over.id) {
      reorderModules(String(active.id), String(over.id))
    }
  }

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 py-3 border-b flex items-center justify-between">
        <h2 className="text-sm font-semibold">简历模块</h2>
        <ModuleManager />
      </div>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={sorted.map((m) => m.id)} strategy={verticalListSortingStrategy}>
          <div className="flex-1 overflow-y-auto divide-y">
            {sorted.map((module) => (
              <SortableModuleItem key={module.id} module={module} />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  )
}
