import type { TemplateProps, TemplateId } from "@/types/resume"
import { ClassicTemplate } from "./classic/Template"
import { ModernTemplate } from "./modern/Template"
import { GeekTemplate } from "./geek/Template"
import { MinimalTemplate } from "./minimal/Template"
import { CreativeTemplate } from "./creative/Template"

const TEMPLATES: Record<TemplateId, React.FC<TemplateProps>> = {
  classic:  ClassicTemplate,
  modern:   ModernTemplate,
  geek:     GeekTemplate,
  minimal:  MinimalTemplate,
  creative: CreativeTemplate,
}

export function TemplateRenderer(props: TemplateProps) {
  const Template = TEMPLATES[props.resume.templateId] ?? ClassicTemplate
  return <Template {...props} />
}
