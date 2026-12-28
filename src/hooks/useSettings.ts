import { useMemo, useState } from "react"

import { DEFAULT_MOVES } from "@/constants/moves"

import { generateMove } from "@/lib/generate-move"
import { MIN_MOVES, validateMoves } from "@/lib/validate-moves"

import type { Move } from "@/types/game"

export interface SettingsProps {
  moves: Move[]
  onSave: (moves: Move[]) => void
}

export function useSettings({ moves, onSave }: SettingsProps) {
  const [open, setOpen] = useState(false)
  const [draftMoves, setDraftMoves] = useState(moves)

  const validation = useMemo(() => validateMoves(draftMoves), [draftMoves])

  function handleOpenChange(open: boolean) {
    if (open) setDraftMoves(moves)

    setOpen(open)
  }

  function addMove() {
    const move = generateMove(draftMoves)

    setDraftMoves((previous) => [...previous, move])
  }

  function removeMove(id: string) {
    setDraftMoves((previous) =>
      previous.length > MIN_MOVES
        ? previous.filter((move) => move.id !== id)
        : previous
    )
  }

  function updateMove(updated: Move) {
    setDraftMoves((previous) =>
      previous.map((move) => (move.id === updated.id ? updated : move))
    )
  }

  function resetMoves() {
    setDraftMoves(DEFAULT_MOVES)
  }

  function saveSettings() {
    if (!validation.valid) return

    onSave(validation.moves)
    setOpen(false)
  }

  return {
    open,
    draftMoves,
    validation,
    canRemove: draftMoves.length > MIN_MOVES,
    handleOpenChange,
    reorderMoves: setDraftMoves,
    addMove,
    removeMove,
    updateMove,
    resetMoves,
    saveSettings,
  }
}
