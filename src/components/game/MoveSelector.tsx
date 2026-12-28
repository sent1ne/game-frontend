import { SearchPicker } from "@/components/shared/SearchPicker"

import { MOVE_ICONS } from "@/constants/move-icons"

import { ChevronDownIcon } from "@/lib/icons"

import type { Move } from "@/types/game"

interface MoveSelectorProps {
  moves: Move[]
  onSelect: (move: Move) => void
  disabled?: boolean
}

export function MoveSelector({
  moves,
  onSelect,
  disabled = false,
}: MoveSelectorProps) {
  const options = moves.map((move) => ({
    id: move.id,
    label: move.name,
    icon: MOVE_ICONS[move.icon],
    value: move,
  }))

  return (
    <SearchPicker
      options={options}
      onSelect={onSelect}
      placeholder="Search moves..."
      disabled={disabled}
    >
      <span className="text-sm font-medium">
        Choose your move
      </span>

      <span className="flex items-center gap-2 text-muted-foreground">
        <span className="text-xs tabular-nums">
          {moves.length}
        </span>

        <ChevronDownIcon
          className="size-4"
          aria-hidden="true"
        />
      </span>
    </SearchPicker>
  )
}