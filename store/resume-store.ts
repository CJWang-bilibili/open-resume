"use client"

import { create } from "zustand"
import { nanoid } from "nanoid"
import type {
  Resume,
  ResumeModule,
  ModuleType,
  TemplateId,
  BasicInfoData,
} from "@/types/resume"
import { createDefaultModule } from "@/lib/resume-defaults"

interface ResumeStore {
  resume: Resume | null
  isDirty: boolean
  isSaving: boolean
  selectedModuleId: string | null

  setResume: (resume: Resume) => void
  updateBasicInfo: (data: Partial<BasicInfoData>) => void
  updateModule: (moduleId: string, data: Record<string, unknown>) => void
  addModule: (type: ModuleType) => void
  removeModule: (moduleId: string) => void
  toggleModuleVisibility: (moduleId: string) => void
  reorderModules: (activeId: string, overId: string) => void
  setTemplate: (templateId: TemplateId) => void
  setThemeColor: (color: string) => void
  setTitle: (title: string) => void
  setSelectedModule: (moduleId: string | null) => void
  markDirty: () => void
  markSaved: () => void
  setIsSaving: (saving: boolean) => void
}

export const useResumeStore = create<ResumeStore>((set, get) => ({
  resume: null,
  isDirty: false,
  isSaving: false,
  selectedModuleId: null,

  setResume: (resume) => set({ resume, isDirty: false }),

  updateBasicInfo: (data) =>
    set((state) => {
      if (!state.resume) return state
      const modules = state.resume.modules.map((m) =>
        m.type === "basicInfo" ? { ...m, data: { ...m.data, ...data } } : m
      )
      return { resume: { ...state.resume, modules }, isDirty: true }
    }),

  updateModule: (moduleId, data) =>
    set((state) => {
      if (!state.resume) return state
      const modules = state.resume.modules.map((m) =>
        m.id === moduleId ? { ...m, data: { ...m.data, ...data } } : m
      )
      return { resume: { ...state.resume, modules }, isDirty: true }
    }),

  addModule: (type) =>
    set((state) => {
      if (!state.resume) return state
      const maxOrder = state.resume.modules.reduce(
        (max, m) => Math.max(max, m.order),
        -1
      )
      const newModule: ResumeModule = {
        id: nanoid(),
        type,
        title: createDefaultModule(type).title,
        visible: true,
        order: maxOrder + 1,
        data: createDefaultModule(type).data,
      }
      return {
        resume: {
          ...state.resume,
          modules: [...state.resume.modules, newModule],
        },
        isDirty: true,
      }
    }),

  removeModule: (moduleId) =>
    set((state) => {
      if (!state.resume) return state
      return {
        resume: {
          ...state.resume,
          modules: state.resume.modules.filter((m) => m.id !== moduleId),
        },
        isDirty: true,
      }
    }),

  toggleModuleVisibility: (moduleId) =>
    set((state) => {
      if (!state.resume) return state
      const modules = state.resume.modules.map((m) =>
        m.id === moduleId ? { ...m, visible: !m.visible } : m
      )
      return { resume: { ...state.resume, modules }, isDirty: true }
    }),

  reorderModules: (activeId, overId) =>
    set((state) => {
      if (!state.resume) return state
      const modules = [...state.resume.modules]
      const activeIndex = modules.findIndex((m) => m.id === activeId)
      const overIndex = modules.findIndex((m) => m.id === overId)
      if (activeIndex === -1 || overIndex === -1) return state

      const [moved] = modules.splice(activeIndex, 1)
      modules.splice(overIndex, 0, moved)

      const reordered = modules.map((m, i) => ({ ...m, order: i }))
      return { resume: { ...state.resume, modules: reordered }, isDirty: true }
    }),

  setTemplate: (templateId) =>
    set((state) => {
      if (!state.resume) return state
      return { resume: { ...state.resume, templateId }, isDirty: true }
    }),

  setThemeColor: (themeColor) =>
    set((state) => {
      if (!state.resume) return state
      return { resume: { ...state.resume, themeColor }, isDirty: true }
    }),

  setTitle: (title) =>
    set((state) => {
      if (!state.resume) return state
      return { resume: { ...state.resume, title }, isDirty: true }
    }),

  setSelectedModule: (moduleId) => set({ selectedModuleId: moduleId }),

  markDirty: () => set({ isDirty: true }),

  markSaved: () => set({ isDirty: false, isSaving: false }),

  setIsSaving: (isSaving) => set({ isSaving }),
}))
