import type {
  Resume, ResumeModule, ModuleType,
  BasicInfoData, WorkExpItem, EducationItem, ProjectItem, SkillItem, AwardItem, CustomItem,
} from "@/types/resume"

export function getModule(resume: Resume, type: ModuleType): ResumeModule | undefined {
  return resume.modules
    .filter((m) => m.visible)
    .find((m) => m.type === type)
}

export function getSortedModules(resume: Resume): ResumeModule[] {
  return [...resume.modules]
    .filter((m) => m.visible)
    .sort((a, b) => a.order - b.order)
}

export function getBasicInfo(resume: Resume): Partial<BasicInfoData> {
  return (getModule(resume, "basicInfo")?.data ?? {}) as Partial<BasicInfoData>
}

export function getWorkExps(resume: Resume): WorkExpItem[] {
  return (getModule(resume, "workExp")?.data?.items as WorkExpItem[]) ?? []
}

export function getEducations(resume: Resume): EducationItem[] {
  return (getModule(resume, "education")?.data?.items as EducationItem[]) ?? []
}

export function getProjects(resume: Resume): ProjectItem[] {
  return (getModule(resume, "project")?.data?.items as ProjectItem[]) ?? []
}

export function getSkills(resume: Resume): SkillItem[] {
  return (getModule(resume, "skills")?.data?.items as SkillItem[]) ?? []
}

export function getAwards(resume: Resume): AwardItem[] {
  return (getModule(resume, "awards")?.data?.items as AwardItem[]) ?? []
}

export function getAdvantage(resume: Resume): string {
  return (getModule(resume, "advantage")?.data?.content as string) ?? ""
}
