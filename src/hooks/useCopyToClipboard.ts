import { useEffect, useState } from "react"

interface CopyFeedback {
  value: string
  status: "copied" | "error"
}

export function useCopyToClipboard(value?: string) {
  const [feedback, setFeedback] = useState<CopyFeedback | null>(null)

  useEffect(() => {
    if (!feedback) return

    const timeout = window.setTimeout(() => setFeedback(null), 2000)

    return () => window.clearTimeout(timeout)
  }, [feedback])

  async function copy() {
    if (value === undefined) return

    try {
      await navigator.clipboard.writeText(value)

      setFeedback({
        value,
        status: "copied",
      })
    } catch {
      setFeedback({
        value,
        status: "error",
      })
    }
  }

  const status = feedback && feedback.value === value ? feedback.status : "idle"

  return {
    copy,
    isCopied: status === "copied",
    isError: status === "error",
  }
}
