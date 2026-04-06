import type { TemplateProps } from "@/types/resume"
import {
  getBasicInfo, getWorkExps, getEducations, getProjects,
  getSkills, getAwards, getAdvantage,
} from "../template-utils"
import { Phone, Mail, MapPin, GitBranch, Globe } from "lucide-react"

export function ModernTemplate({ resume, themeColor }: TemplateProps) {
  const info = getBasicInfo(resume)
  const works = getWorkExps(resume)
  const edus = getEducations(resume)
  const projects = getProjects(resume)
  const skills = getSkills(resume)
  const awards = getAwards(resume)
  const advantage = getAdvantage(resume)
  const color = themeColor

  return (
    <div className="bg-white w-full min-h-[1123px] font-sans text-[13px] text-gray-800">
      {/* Colored header band */}
      <div className="px-10 py-8" style={{ backgroundColor: color }}>
        <h1 className="text-3xl font-extrabold text-white">{info.name || "你的姓名"}</h1>
        <p className="text-white/80 text-sm mt-1">{info.jobTitle}</p>
        <div className="flex flex-wrap gap-x-5 gap-y-1 mt-3 text-xs text-white/70">
          {info.phone && <span className="flex items-center gap-1"><Phone className="h-3 w-3" />{info.phone}</span>}
          {info.email && <span className="flex items-center gap-1"><Mail className="h-3 w-3" />{info.email}</span>}
          {info.city && <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{info.city}</span>}
          {info.github && <span className="flex items-center gap-1"><GitBranch className="h-3 w-3" />{info.github}</span>}
          {info.blog && <span className="flex items-center gap-1"><Globe className="h-3 w-3" />{info.blog}</span>}
        </div>
      </div>

      <div className="px-10 py-8 space-y-6">
        {advantage && (
          <Card title="个人优势" color={color}>
            <p className="whitespace-pre-line text-gray-700">{advantage}</p>
          </Card>
        )}

        {works.length > 0 && (
          <Card title="工作经历" color={color}>
            {works.map((w) => (
              <div key={w.id} className="mb-4">
                <div className="flex justify-between font-semibold">
                  <span>{w.company}</span>
                  <span className="text-xs text-gray-400 font-normal">{w.startDate} — {w.endDate}</span>
                </div>
                <p className="text-xs text-gray-500 mb-1" style={{ color }}>{w.position}</p>
                <p className="text-gray-700 whitespace-pre-line">{w.description}</p>
              </div>
            ))}
          </Card>
        )}

        {edus.length > 0 && (
          <Card title="教育经历" color={color}>
            {edus.map((e) => (
              <div key={e.id} className="mb-3 flex justify-between">
                <div>
                  <span className="font-semibold">{e.school}</span>
                  <span className="text-gray-500 ml-2">{e.major} · {e.degree}</span>
                </div>
                <span className="text-xs text-gray-400">{e.startDate} — {e.endDate}</span>
              </div>
            ))}
          </Card>
        )}

        {projects.length > 0 && (
          <Card title="项目经历" color={color}>
            {projects.map((p) => (
              <div key={p.id} className="mb-4">
                <div className="flex justify-between font-semibold">
                  <span>{p.name}</span>
                  <span className="text-xs text-gray-400 font-normal">{p.startDate} — {p.endDate}</span>
                </div>
                <p className="text-xs mb-1" style={{ color }}>{p.role}{p.techStack?.length ? ` · ${p.techStack.join(" / ")}` : ""}</p>
                <p className="text-gray-700 whitespace-pre-line">{p.description}</p>
              </div>
            ))}
          </Card>
        )}

        {skills.length > 0 && (
          <Card title="专业技能" color={color}>
            {skills.map((s) => (
              <div key={s.id} className="mb-1.5">
                <span className="font-medium">{s.category}：</span>
                <span className="text-gray-600">{s.items.join("、")}</span>
              </div>
            ))}
          </Card>
        )}

        {awards.length > 0 && (
          <Card title="荣誉奖项" color={color}>
            {awards.map((a) => (
              <div key={a.id} className="mb-1.5 flex justify-between">
                <span>{a.title}</span>
                <span className="text-xs text-gray-400">{a.date}</span>
              </div>
            ))}
          </Card>
        )}
      </div>
    </div>
  )
}

function Card({ title, color, children }: { title: string; color: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <div className="w-1 h-5 rounded-full" style={{ backgroundColor: color }} />
        <h2 className="text-sm font-bold">{title}</h2>
      </div>
      {children}
    </div>
  )
}
