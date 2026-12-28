import { MOVE_ICONS } from "@/constants/move-icons"

import type { AppIcon } from "@/lib/icons"
import type { Move } from "@/types/game"

import { MoveCard, type CardState } from "./MoveCard"

interface PlayerCardProps {
  label: string
  move?: Move
  state: CardState
  placeholderIcon: AppIcon
}

export function PlayerCard({
  label,
  move,
  state,
  placeholderIcon,
}: PlayerCardProps) {
  const icon = move
    ? MOVE_ICONS[move.icon]
    : placeholderIcon

  const caption =
    move?.name ?? (state === "ready" ? "Ready" : "—")

  return (
    <section className="flex min-w-0 flex-col items-center gap-3">
      <h3 className="text-sm font-medium">
        {label}
      </h3>

      <MoveCard
        icon={icon}
        state={state}
      />

      <span
        title={move?.name}
        className="h-5 max-w-full truncate text-sm text-muted-foreground"
      >
        {caption}
      </span>
    </section>
  )
}