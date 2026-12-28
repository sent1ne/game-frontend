import { OUTCOMES } from "@/constants/outcomes"
import { cn } from "@/lib/utils"

import type { Outcome } from "@/types/game"

interface GameResultProps {
  outcome?: Outcome
}

export function GameResult({ outcome }: GameResultProps) {
  const { label, textClassName } = OUTCOMES[outcome ?? "idle"]

  return (
    <p
      role="status"
      className={cn(
        "flex h-7 items-center justify-center text-lg font-semibold",
        textClassName
      )}
    >
      {label}
    </p>
  )
}