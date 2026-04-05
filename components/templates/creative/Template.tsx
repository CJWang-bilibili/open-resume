import type { TemplateProps } from "@/types/resume"
import {
  getBasicInfo, getWorkExps, getEducations, getProjects,
  getSkills, getAwards, getAdvantage,
} from "../template-utils"
import { Phone, Mail, MapPin, GitBranch, Globe } from "lucide-react"

export function CreativeTemplate({ resume, themeColor }: TemplateProps) {
  const info = getBasicInfo(resume)
  const works = getWorkExps(resume)
  const edus = getEducations(resume)
  const projects = getProjects(resume)
  const skills = getSkills(resume)
  const awards = getAwards(resume)
  const advantage = getAdvantage(resume)
  const color = themeColor

  return (
    <div className="bg-white w-full min-h-[1123px] font-sans text-[12.5px] flex">
      {/* Left sidebar */}
      <div className="w-56 shrink-0 py-10 px-6 flex flex-col gap-6 text-white" style={{ backgroundColor: color }}>
        {/* Avatar placeholder */}
        <div className="w-20 h-20 rounded-full bg-white/20 mx-auto flex items-center justify-center text-2xl font-bold">
          {(info.name || "?")[0]}
        </div>

        <div className="text-center">
          <h1 className="font-bold text-lg leading-tight">{info.name || "你的姓名"}</h1>
          <p className="text-white/70 text-xs mt-1">{info.jobTitle}</p>
        </div>

        {/* Contact */}
        <div className="space-y-2 text-xs text-white/80">
          {info.phone && <div className="flex items-center gap-2"><Phone className="h-3 w-3 shrink-0" />{info.phone}</div>}
          {info.email && <div className="flex items-center gap-2"><Mail className="h-3 w-3 shrink-0" /><span className="break-all">{info.email}</span></div>}
          {info.city && <div className="flex items-center gap-2"><MapPin className="h-3 w-3 shrink-0" />{info.city}</div>}
          {info.github && <div className="flex items-center gap-2"><GitBranch className="h-3 w-3 shrink-0" />{info.github}</div>}
          {info.blog && <div className="flex items-center gap-2"><Globe className="h-3 w-3 shrink-0" />{info.blog}</div>}
        </div>

        {/* Skills in sidebar */}
        {skills.length > 0 && (
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white/60 mb-2">技能</h3>
            {skills.map((s) => (
              <div key={s.id} className="mb-2">
                <p className="text-xs font-medium text-white/80 mb-1">{s.category}</p>
                <div className="flex flex-wrap gap-1">
                  {s.items.map((item) => (
                    <span key={item} className="text-[10px] bg-white/20 rounded px-1.5 py-0.5">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Awards in sidebar */}
        {awards.length > 0 && (
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white/60 mb-2">荣誉</h3>
            {awards.map((a) => (
              <div key={a.id} className="mb-1.5 text-xs text-white/80">
                <p>{a.title}</p>
                <p className="text-white/50 text-[10px]">{a.date}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Right main content */}
      <div className="flex-1 py-10 px-8 space-y-6 text-gray-800">
        {advantage && (
          <CSection title="个人优势" color={color}>
            <p className="text-gray-600 whitespace-pre-line">{advantage}</p>
          </CSection>
        )}

        {works.length > 0 && (
          <CSection title="工作经历" color={color}>
            {works.map((w) => (
              <div key={w.id} className="mb-4">
                <div className="flex justify-between font-semibold">
                  <span>{w.company}</span>
                  <span className="text-xs text-gray-400 font-normal">{w.startDate} — {w.endDate}</span>
                </div>
                <p className="text-xs mb-1" style={{ color }}>{w.position}</p>
                <p className="text-gray-600 whitespace-pre-line">{w.description}</p>
              </div>
            ))}
          </CSection>
        )}

        {edus.length > 0 && (
          <CSection title="教育经历" color={color}>
            {edus.map((e) => (
              <div key={e.id} className="mb-2 flex justify-between">
                <div>
                  <span className="font-semibold">{e.school}</span>
                  <span className="text-gray-500 ml-2">{e.major} · {e.degree}</span>
                </div>
                <span className="text-xs text-gray-400">{e.startDate} — {e.endDate}</span>
              </div>
            ))}
          </CSection>
        )}

        {projects.length > 0 && (
          <CSection title="项目经历" color={color}>
            {projects.map((p) => (
              <div key={p.id} className="mb-4">
                <div className="flex justify-between font-semibold">
                  <span>{p.name}</span>
                  <span className="text-xs text-gray-400 font-normal">{p.startDate} — {p.endDate}</span>
                </div>
                <p className="text-xs mb-1" style={{ color }}>{p.role}{p.techStack?.length ? ` · ${p.techStack.join(" / ")}` : ""}</p>
                <p className="text-gray-600 whitespace-pre-line">{p.description}</p>
              </div>
            ))}
          </CSection>
        )}
      </div>
    </div>
  )
}

function CSection({ title, color, children }: { title: string; color: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-sm font-bold mb-2 pb-1 border-b-2" style={{ borderColor: color, color }}>{title}</h2>
      {children}
    </div>
  )
}
