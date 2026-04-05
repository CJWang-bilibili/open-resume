import type { TemplateProps } from "@/types/resume"
import {
  getBasicInfo, getWorkExps, getEducations, getProjects,
  getSkills, getAwards, getAdvantage,
} from "../template-utils"

export function GeekTemplate({ resume, themeColor }: TemplateProps) {
  const info = getBasicInfo(resume)
  const works = getWorkExps(resume)
  const edus = getEducations(resume)
  const projects = getProjects(resume)
  const skills = getSkills(resume)
  const awards = getAwards(resume)
  const advantage = getAdvantage(resume)
  const color = themeColor

  return (
    <div className="bg-[#0f1117] text-gray-100 w-full min-h-[1123px] font-mono text-[12.5px] leading-relaxed p-10">
      {/* ASCII-style header */}
      <div className="border border-gray-600 p-4 mb-6">
        <div style={{ color }} className="text-lg font-bold mb-1">
          {`> ${info.name || "YOUR_NAME"}`}
        </div>
        <div className="text-gray-400 text-xs">
          {`# ${info.jobTitle || "Software Engineer"}`}
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-0.5 mt-2 text-xs text-gray-500">
          {info.phone && <span>{`tel: ${info.phone}`}</span>}
          {info.email && <span>{`email: ${info.email}`}</span>}
          {info.city && <span>{`loc: ${info.city}`}</span>}
          {info.github && <span style={{ color }}>{`github: ${info.github}`}</span>}
          {info.blog && <span>{`blog: ${info.blog}`}</span>}
          {info.yearsOfExp && <span>{`exp: ${info.yearsOfExp}yr`}</span>}
        </div>
      </div>

      {advantage && (
        <GeekSection title="ABOUT" color={color}>
          <p className="text-gray-300 whitespace-pre-line">{advantage}</p>
        </GeekSection>
      )}

      {works.length > 0 && (
        <GeekSection title="EXPERIENCE" color={color}>
          {works.map((w) => (
            <div key={w.id} className="mb-4">
              <div style={{ color }} className="font-bold">{`[${w.company}]`} <span className="text-gray-400 font-normal text-xs">{w.position}</span></div>
              <div className="text-gray-500 text-xs mb-1">{w.startDate} → {w.endDate}</div>
              <p className="text-gray-300 whitespace-pre-line">{w.description}</p>
            </div>
          ))}
        </GeekSection>
      )}

      {edus.length > 0 && (
        <GeekSection title="EDUCATION" color={color}>
          {edus.map((e) => (
            <div key={e.id} className="mb-2">
              <span style={{ color }}>{e.school}</span>
              <span className="text-gray-400 ml-2">{e.major} / {e.degree}</span>
              <span className="text-gray-600 ml-2 text-xs">{e.startDate}~{e.endDate}</span>
            </div>
          ))}
        </GeekSection>
      )}

      {projects.length > 0 && (
        <GeekSection title="PROJECTS" color={color}>
          {projects.map((p) => (
            <div key={p.id} className="mb-4">
              <div style={{ color }} className="font-bold">{p.name}</div>
              <div className="text-gray-500 text-xs mb-1">
                {p.role} · {p.startDate}→{p.endDate}
                {p.techStack?.length ? ` · stack: [${p.techStack.join(", ")}]` : ""}
              </div>
              <p className="text-gray-300 whitespace-pre-line">{p.description}</p>
            </div>
          ))}
        </GeekSection>
      )}

      {skills.length > 0 && (
        <GeekSection title="SKILLS" color={color}>
          {skills.map((s) => (
            <div key={s.id} className="mb-1">
              <span className="text-gray-400">{s.category}: </span>
              <span style={{ color }}>{s.items.join(" | ")}</span>
            </div>
          ))}
        </GeekSection>
      )}

      {awards.length > 0 && (
        <GeekSection title="AWARDS" color={color}>
          {awards.map((a) => (
            <div key={a.id} className="mb-1">
              <span style={{ color }}>★ </span>{a.title}
              <span className="text-gray-600 ml-2 text-xs">{a.date}</span>
            </div>
          ))}
        </GeekSection>
      )}
    </div>
  )
}

function GeekSection({ title, color, children }: { title: string; color: string; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <div className="text-xs mb-2" style={{ color }}>
        {`## ${title}`}
        <span className="text-gray-700 ml-2">{"─".repeat(40)}</span>
      </div>
      <div className="pl-2">{children}</div>
    </div>
  )
}
