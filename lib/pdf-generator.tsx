import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Font,
} from "@react-pdf/renderer"
import type { Resume, BasicInfoData, WorkExpItem, EducationItem, ProjectItem, SkillItem, AwardItem } from "@/types/resume"

// Helper functions duplicated for server-only PDF context
function getBasicInfo(resume: Resume): Partial<BasicInfoData> {
  const m = resume.modules.find((m) => m.type === "basicInfo" && m.visible)
  return (m?.data ?? {}) as Partial<BasicInfoData>
}
function getItems<T>(resume: Resume, type: string): T[] {
  const m = resume.modules.find((m) => m.type === type && m.visible)
  return (m?.data?.items as T[]) ?? []
}
function getAdvantage(resume: Resume): string {
  const m = resume.modules.find((m) => m.type === "advantage" && m.visible)
  return (m?.data?.content as string) ?? ""
}

const styles = StyleSheet.create({
  page: { padding: 40, fontFamily: "Helvetica", fontSize: 10, color: "#333" },
  name: { fontSize: 20, fontFamily: "Helvetica-Bold", marginBottom: 2 },
  jobTitle: { fontSize: 11, color: "#666", marginBottom: 6 },
  contactRow: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 4, fontSize: 9, color: "#888" },
  sectionTitle: { fontSize: 10, fontFamily: "Helvetica-Bold", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 4, marginTop: 12 },
  divider: { height: 1, marginBottom: 6 },
  row: { flexDirection: "row", justifyContent: "space-between", marginBottom: 2 },
  bold: { fontFamily: "Helvetica-Bold" },
  muted: { color: "#888", fontSize: 9 },
  bodyText: { color: "#555", lineHeight: 1.5 },
  tag: { backgroundColor: "#eee", padding: "2 5", borderRadius: 3, fontSize: 9, marginRight: 3 },
})

interface Props {
  resume: Resume
}

export function ResumePDF({ resume }: Props) {
  const info = getBasicInfo(resume)
  const works = getItems<WorkExpItem>(resume, "workExp")
  const edus = getItems<EducationItem>(resume, "education")
  const projects = getItems<ProjectItem>(resume, "project")
  const skills = getItems<SkillItem>(resume, "skills")
  const awards = getItems<AwardItem>(resume, "awards")
  const advantage = getAdvantage(resume)
  const color = resume.themeColor

  return (
    <Document title={resume.title}>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <Text style={styles.name}>{info.name || ""}</Text>
        {info.jobTitle && <Text style={styles.jobTitle}>{info.jobTitle}</Text>}
        <View style={styles.contactRow}>
          {info.phone && <Text>{info.phone}</Text>}
          {info.email && <Text>{info.email}</Text>}
          {info.city && <Text>{info.city}</Text>}
          {info.github && <Text>{info.github}</Text>}
          {info.blog && <Text>{info.blog}</Text>}
        </View>

        {/* Advantage */}
        {advantage ? (
          <>
            <Text style={[styles.sectionTitle, { color }]}>个人优势</Text>
            <View style={[styles.divider, { backgroundColor: color + "40" }]} />
            <Text style={styles.bodyText}>{advantage}</Text>
          </>
        ) : null}

        {/* Work */}
        {works.length > 0 ? (
          <>
            <Text style={[styles.sectionTitle, { color }]}>工作经历</Text>
            <View style={[styles.divider, { backgroundColor: color + "40" }]} />
            {works.map((w) => (
              <View key={w.id} style={{ marginBottom: 8 }}>
                <View style={styles.row}>
                  <Text style={styles.bold}>{w.company}</Text>
                  <Text style={styles.muted}>{w.startDate} — {w.endDate}</Text>
                </View>
                <Text style={styles.muted}>{w.position}</Text>
                <Text style={styles.bodyText}>{w.description}</Text>
              </View>
            ))}
          </>
        ) : null}

        {/* Education */}
        {edus.length > 0 ? (
          <>
            <Text style={[styles.sectionTitle, { color }]}>教育经历</Text>
            <View style={[styles.divider, { backgroundColor: color + "40" }]} />
            {edus.map((e) => (
              <View key={e.id} style={{ marginBottom: 6 }}>
                <View style={styles.row}>
                  <Text><Text style={styles.bold}>{e.school}</Text> · {e.major} · {e.degree}</Text>
                  <Text style={styles.muted}>{e.startDate} — {e.endDate}</Text>
                </View>
              </View>
            ))}
          </>
        ) : null}

        {/* Projects */}
        {projects.length > 0 ? (
          <>
            <Text style={[styles.sectionTitle, { color }]}>项目经历</Text>
            <View style={[styles.divider, { backgroundColor: color + "40" }]} />
            {projects.map((p) => (
              <View key={p.id} style={{ marginBottom: 8 }}>
                <View style={styles.row}>
                  <Text style={styles.bold}>{p.name}</Text>
                  <Text style={styles.muted}>{p.startDate} — {p.endDate}</Text>
                </View>
                <Text style={styles.muted}>{p.role}{p.techStack?.length ? ` · ${p.techStack.join(" / ")}` : ""}</Text>
                <Text style={styles.bodyText}>{p.description}</Text>
              </View>
            ))}
          </>
        ) : null}

        {/* Skills */}
        {skills.length > 0 ? (
          <>
            <Text style={[styles.sectionTitle, { color }]}>专业技能</Text>
            <View style={[styles.divider, { backgroundColor: color + "40" }]} />
            {skills.map((s) => (
              <View key={s.id} style={{ flexDirection: "row", marginBottom: 3, flexWrap: "wrap" }}>
                <Text style={styles.bold}>{s.category}：</Text>
                <Text style={styles.bodyText}>{s.items.join("、")}</Text>
              </View>
            ))}
          </>
        ) : null}

        {/* Awards */}
        {awards.length > 0 ? (
          <>
            <Text style={[styles.sectionTitle, { color }]}>荣誉奖项</Text>
            <View style={[styles.divider, { backgroundColor: color + "40" }]} />
            {awards.map((a) => (
              <View key={a.id} style={[styles.row, { marginBottom: 4 }]}>
                <Text>{a.title}</Text>
                <Text style={styles.muted}>{a.date}</Text>
              </View>
            ))}
          </>
        ) : null}
      </Page>
    </Document>
  )
}
