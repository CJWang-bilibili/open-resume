export type TemplateId = "classic" | "modern" | "geek" | "minimal" | "creative"

export type ModuleType =
  | "basicInfo"
  | "advantage"
  | "workExp"
  | "education"
  | "project"
  | "skills"
  | "awards"
  | "custom"

export interface ResumeModule {
  id: string
  type: ModuleType
  title: string
  visible: boolean
  order: number
  data: Record<string, unknown>
}

export interface BasicInfoData {
  name: string
  avatar?: string
  gender?: string
  age?: number
  phone: string
  email: string
  city: string
  jobTitle: string
  salaryMin?: number
  salaryMax?: number
  yearsOfExp?: number
  github?: string
  blog?: string
}

export interface WorkExpItem {
  id: string
  company: string
  position: string
  startDate: string
  endDate: string // 'present' or date string
  description: string
}

export interface EducationItem {
  id: string
  school: string
  major: string
  degree: string
  startDate: string
  endDate: string
  gpa?: string
  description?: string
}

export interface ProjectItem {
  id: string
  name: string
  role: string
  startDate: string
  endDate: string // 'present' or date string
  techStack: string[]
  description: string
  link?: string
}

export interface SkillItem {
  id: string
  category: string
  items: string[]
}

export interface AwardItem {
  id: string
  title: string
  date: string
  description?: string
}

export interface CustomItem {
  id: string
  title: string
  content: string
}

export interface Resume {
  id: string
  userId: string
  title: string
  templateId: TemplateId
  themeColor: string
  modules: ResumeModule[]
  isPublic: boolean
  shareToken?: string
  createdAt: Date
  updatedAt: Date
}

export interface TemplateProps {
  resume: Resume
  themeColor: string
  isPdfMode?: boolean
}
