import { OUTCOMES } from "@/constants/outcomes"

import type { AppIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

import type { Outcome } from "@/types/game"

export type CardState = Outcome | "idle" | "ready"

interface MoveCardProps {
  icon: AppIcon
  state: CardState
}

export function MoveCard({
  icon: Icon,
  state,
}: MoveCardProps) {
  const color =
    state === "ready"
      ? "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400"
      : OUTCOMES[state].cardClassName

  return (
    <div
      className={cn(
        "flex size-20 shrink-0 items-center justify-center rounded-xl border border-border transition-colors duration-300 sm:size-24",
        color
      )}
    >
      <Icon
        className="size-4/5"
        stroke={1}
        aria-hidden="true"
      />
    </div>
  )
}