"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Plus, Loader2 } from "lucide-react"

export function NewResumeButton() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  async function handleCreate() {
    setLoading(true)
    try {
      const res = await fetch("/api/resumes", { method: "POST" })
      const data = await res.json()
      router.push(`/editor/${data.id}`)
    } catch {
      setLoading(false)
    }
  }

  return (
    <Button onClick={handleCreate} disabled={loading} className="bg-indigo-600 hover:bg-indigo-700 text-white gap-1.5">
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
      新建简历
    </Button>
  )
}
