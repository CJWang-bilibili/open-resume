import { nanoid } from "nanoid"
import type { ModuleType, ResumeModule, Resume, TemplateId } from "@/types/resume"

interface ModuleDefault {
  title: string
  data: Record<string, unknown>
}

export function createDefaultModule(type: ModuleType): ModuleDefault {
  switch (type) {
    case "basicInfo":
      return {
        title: "个人信息",
        data: {
          name: "",
          phone: "",
          email: "",
          city: "",
          jobTitle: "",
          github: "",
          blog: "",
        },
      }
    case "advantage":
      return {
        title: "个人优势",
        data: { content: "" },
      }
    case "workExp":
      return {
        title: "工作经历",
        data: { items: [] },
      }
    case "education":
      return {
        title: "教育经历",
        data: { items: [] },
      }
    case "project":
      return {
        title: "项目经历",
        data: { items: [] },
      }
    case "skills":
      return {
        title: "专业技能",
        data: { items: [] },
      }
    case "awards":
      return {
        title: "荣誉奖项",
        data: { items: [] },
      }
    case "custom":
      return {
        title: "自定义模块",
        data: { items: [] },
      }
  }
}

export function createDefaultResume(userId: string): Omit<Resume, "id" | "createdAt" | "updatedAt"> {
  const modules: ResumeModule[] = [
    {
      id: nanoid(),
      type: "basicInfo",
      ...createDefaultModule("basicInfo"),
      visible: true,
      order: 0,
    },
    {
      id: nanoid(),
      type: "advantage",
      ...createDefaultModule("advantage"),
      visible: true,
      order: 1,
    },
    {
      id: nanoid(),
      type: "workExp",
      ...createDefaultModule("workExp"),
      visible: true,
      order: 2,
    },
    {
      id: nanoid(),
      type: "education",
      ...createDefaultModule("education"),
      visible: true,
      order: 3,
    },
    {
      id: nanoid(),
      type: "project",
      ...createDefaultModule("project"),
      visible: true,
      order: 4,
    },
    {
      id: nanoid(),
      type: "skills",
      ...createDefaultModule("skills"),
      visible: true,
      order: 5,
    },
  ]

  return {
    userId,
    title: "我的简历",
    templateId: "classic" as TemplateId,
    themeColor: "#4F46E5",
    modules,
    isPublic: false,
  }
}
