import type { TemplateProps } from "@/types/resume"
import {
  getBasicInfo, getWorkExps, getEducations, getProjects,
  getSkills, getAwards, getAdvantage, getModule,
} from "../template-utils"
import { Phone, Mail, MapPin, GitBranch, Globe } from "lucide-react"

export function ClassicTemplate({ resume, themeColor }: TemplateProps) {
  const info = getBasicInfo(resume)
  const works = getWorkExps(resume)
  const edus = getEducations(resume)
  const projects = getProjects(resume)
  const skills = getSkills(resume)
  const awards = getAwards(resume)
  const advantage = getAdvantage(resume)

  const color = themeColor

  return (
    <div className="bg-white w-full min-h-[1123px] font-sans text-[13px] text-gray-800 leading-relaxed p-10">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold" style={{ color }}>{info.name || "你的姓名"}</h1>
        <p className="text-base text-gray-500 mt-0.5">{info.jobTitle}</p>
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-xs text-gray-500">
          {info.phone && <span className="flex items-center gap-1"><Phone className="h-3 w-3" />{info.phone}</span>}
          {info.email && <span className="flex items-center gap-1"><Mail className="h-3 w-3" />{info.email}</span>}
          {info.city && <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{info.city}</span>}
          {info.github && <span className="flex items-center gap-1"><GitBranch className="h-3 w-3" />{info.github}</span>}
          {info.blog && <span className="flex items-center gap-1"><Globe className="h-3 w-3" />{info.blog}</span>}
          {info.yearsOfExp && <span>{info.yearsOfExp} 年经验</span>}
        </div>
      </div>

      {/* Advantage */}
      {advantage && (
        <Section title="个人优势" color={color}>
          <p className="text-gray-700 whitespace-pre-line">{advantage}</p>
        </Section>
      )}

      {/* Work Exp */}
      {works.length > 0 && (
        <Section title="工作经历" color={color}>
          {works.map((w) => (
            <div key={w.id} className="mb-4">
              <div className="flex justify-between items-baseline">
                <span className="font-semibold">{w.company}</span>
                <span className="text-xs text-gray-400">{w.startDate} — {w.endDate}</span>
              </div>
              <p className="text-gray-500 text-xs mb-1">{w.position}</p>
              <p className="text-gray-700 whitespace-pre-line">{w.description}</p>
            </div>
          ))}
        </Section>
      )}

      {/* Education */}
      {edus.length > 0 && (
        <Section title="教育经历" color={color}>
          {edus.map((e) => (
            <div key={e.id} className="mb-3 flex justify-between items-start">
              <div>
                <span className="font-semibold">{e.school}</span>
                <span className="text-gray-500 ml-2">{e.major} · {e.degree}</span>
                {e.gpa && <span className="text-gray-400 ml-2 text-xs">GPA {e.gpa}</span>}
              </div>
              <span className="text-xs text-gray-400 shrink-0">{e.startDate} — {e.endDate}</span>
            </div>
          ))}
        </Section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <Section title="项目经历" color={color}>
          {projects.map((p) => (
            <div key={p.id} className="mb-4">
              <div className="flex justify-between items-baseline">
                <span className="font-semibold">{p.name}</span>
                <span className="text-xs text-gray-400">{p.startDate} — {p.endDate}</span>
              </div>
              <p className="text-gray-500 text-xs mb-1">{p.role}{p.techStack?.length ? ` · ${p.techStack.join(" / ")}` : ""}</p>
              <p className="text-gray-700 whitespace-pre-line">{p.description}</p>
            </div>
          ))}
        </Section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <Section title="专业技能" color={color}>
          {skills.map((s) => (
            <div key={s.id} className="mb-1.5">
              <span className="font-medium">{s.category}：</span>
              <span className="text-gray-600">{s.items.join("、")}</span>
            </div>
          ))}
        </Section>
      )}

      {/* Awards */}
      {awards.length > 0 && (
        <Section title="荣誉奖项" color={color}>
          {awards.map((a) => (
            <div key={a.id} className="mb-2 flex justify-between">
              <span>{a.title}</span>
              <span className="text-xs text-gray-400">{a.date}</span>
            </div>
          ))}
        </Section>
      )}
    </div>
  )
}

function Section({ title, color, children }: { title: string; color: string; children: React.ReactNode }) {
  return (
    <div className="mb-5">
      <div className="flex items-center gap-2 mb-2">
        <h2 className="text-sm font-bold uppercase tracking-wide" style={{ color }}>{title}</h2>
        <div className="flex-1 h-px" style={{ backgroundColor: color + "40" }} />
      </div>
      {children}
    </div>
  )
}
