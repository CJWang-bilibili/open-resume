"use client"

import { useResumeStore } from "@/store/resume-store"
import type { ResumeModule, BasicInfoData } from "@/types/resume"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface Props { module: ResumeModule }

export function BasicInfoModule({ module }: Props) {
  const { updateBasicInfo } = useResumeStore()
  const data = module.data as Partial<BasicInfoData>

  function field(key: keyof BasicInfoData) {
    return {
      value: (data[key] as string | number | undefined) ?? "",
      onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
        updateBasicInfo({ [key]: e.target.value }),
    }
  }

  return (
    <div className="pt-3 grid grid-cols-2 gap-x-3 gap-y-3">
      <div className="col-span-2 space-y-1">
        <Label className="text-xs">姓名</Label>
        <Input placeholder="张三" {...field("name")} />
      </div>
      <div className="space-y-1">
        <Label className="text-xs">求职岗位</Label>
        <Input placeholder="前端工程师" {...field("jobTitle")} />
      </div>
      <div className="space-y-1">
        <Label className="text-xs">所在城市</Label>
        <Input placeholder="北京" {...field("city")} />
      </div>
      <div className="space-y-1">
        <Label className="text-xs">手机号</Label>
        <Input placeholder="138xxxx8888" {...field("phone")} />
      </div>
      <div className="space-y-1">
        <Label className="text-xs">邮箱</Label>
        <Input placeholder="me@example.com" {...field("email")} />
      </div>
      <div className="space-y-1">
        <Label className="text-xs">GitHub</Label>
        <Input placeholder="github.com/username" {...field("github")} />
      </div>
      <div className="space-y-1">
        <Label className="text-xs">个人博客</Label>
        <Input placeholder="blog.example.com" {...field("blog")} />
      </div>
      <div className="space-y-1">
        <Label className="text-xs">工作年限</Label>
        <Input type="number" placeholder="3" {...field("yearsOfExp")} />
      </div>
      <div className="space-y-1">
        <Label className="text-xs">性别</Label>
        <Input placeholder="男 / 女" {...field("gender")} />
      </div>
    </div>
  )
}
