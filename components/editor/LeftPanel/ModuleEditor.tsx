"use client"

import type { ResumeModule } from "@/types/resume"
import { BasicInfoModule } from "./modules/BasicInfoModule"
import { AdvantageModule } from "./modules/AdvantageModule"
import { WorkExpModule } from "./modules/WorkExpModule"
import { EducationModule } from "./modules/EducationModule"
import { ProjectModule } from "./modules/ProjectModule"
import { SkillsModule } from "./modules/SkillsModule"
import { AwardsModule } from "./modules/AwardsModule"
import { CustomModule } from "./modules/CustomModule"

interface Props {
  module: ResumeModule
}

export function ModuleEditor({ module }: Props) {
  switch (module.type) {
    case "basicInfo":   return <BasicInfoModule module={module} />
    case "advantage":   return <AdvantageModule module={module} />
    case "workExp":     return <WorkExpModule module={module} />
    case "education":   return <EducationModule module={module} />
    case "project":     return <ProjectModule module={module} />
    case "skills":      return <SkillsModule module={module} />
    case "awards":      return <AwardsModule module={module} />
    case "custom":      return <CustomModule module={module} />
    default:            return null
  }
}
