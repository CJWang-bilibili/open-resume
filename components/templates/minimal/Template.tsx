import type { TemplateProps } from "@/types/resume"
import {
  getBasicInfo, getWorkExps, getEducations, getProjects,
  getSkills, getAwards, getAdvantage,
} from "../template-utils"

export function MinimalTemplate({ resume, themeColor }: TemplateProps) {
  const info = getBasicInfo(resume)
  const works = getWorkExps(resume)
  const edus = getEducations(resume)
  const projects = getProjects(resume)
  const skills = getSkills(resume)
  const awards = getAwards(resume)
  const advantage = getAdvantage(resume)
  const color = themeColor

  return (
    <div className="bg-white w-full min-h-[1123px] font-sans text-[13px] text-gray-700 px-14 py-12">
      {/* Minimal header */}
      <div className="mb-8 pb-4 border-b border-gray-200">
        <h1 className="text-2xl font-light tracking-widest uppercase text-gray-900">{info.name || "YOUR NAME"}</h1>
        {info.jobTitle && <p className="text-sm text-gray-400 mt-1 tracking-wider">{info.jobTitle}</p>}
        <div className="flex flex-wrap gap-x-5 mt-2 text-xs text-gray-400">
          {info.phone && <span>{info.phone}</span>}
          {info.email && <span>{info.email}</span>}
          {info.city && <span>{info.city}</span>}
          {info.github && <span style={{ color }}>{info.github}</span>}
          {info.blog && <span>{info.blog}</span>}
        </div>
      </div>

      {advantage && (
        <MinSection title="简介">
          <p className="text-gray-600 whitespace-pre-line leading-7">{advantage}</p>
        </MinSection>
      )}

      {works.length > 0 && (
        <MinSection title="经历">
          {works.map((w) => (
            <div key={w.id} className="mb-5">
              <div className="flex justify-between text-xs text-gray-400 mb-0.5">
                <span>{w.startDate} — {w.endDate}</span>
              </div>
              <div className="flex gap-2">
                <div className="w-px bg-gray-200 shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">{w.company} · <span className="font-normal text-gray-600">{w.position}</span></p>
                  <p className="mt-1 text-gray-600 whitespace-pre-line">{w.description}</p>
                </div>
              </div>
            </div>
          ))}
        </MinSection>
      )}

      {edus.length > 0 && (
        <MinSection title="教育">
          {edus.map((e) => (
            <div key={e.id} className="mb-3 flex justify-between">
              <div>
                <span className="font-semibold text-gray-900">{e.school}</span>
                <span className="text-gray-500 ml-2">{e.major} · {e.degree}</span>
              </div>
              <span className="text-xs text-gray-400">{e.startDate} — {e.endDate}</span>
            </div>
          ))}
        </MinSection>
      )}

      {projects.length > 0 && (
        <MinSection title="项目">
          {projects.map((p) => (
            <div key={p.id} className="mb-4">
              <p className="font-semibold text-gray-900">{p.name}</p>
              <p className="text-xs text-gray-400 mt-0.5">{p.role} · {p.techStack?.join(" · ")}</p>
              <p className="mt-1 text-gray-600 whitespace-pre-line">{p.description}</p>
            </div>
          ))}
        </MinSection>
      )}

      {skills.length > 0 && (
        <MinSection title="技能">
          {skills.map((s) => (
            <div key={s.id} className="mb-1 text-gray-600">
              <span className="text-gray-900 font-medium">{s.category}  </span>{s.items.join("  ·  ")}
            </div>
          ))}
        </MinSection>
      )}

      {awards.length > 0 && (
        <MinSection title="荣誉">
          {awards.map((a) => (
            <div key={a.id} className="mb-1.5 flex justify-between text-gray-600">
              <span>{a.title}</span>
              <span className="text-xs text-gray-400">{a.date}</span>
            </div>
          ))}
        </MinSection>
      )}
    </div>
  )
}

function MinSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">{title}</h2>
      {children}
    </div>
  )
}
