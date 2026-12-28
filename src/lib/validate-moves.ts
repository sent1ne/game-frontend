import type { Move } from "@/types/game"

export const MIN_MOVES = 3

type ValidationResult =
  { valid: true; moves: Move[] } | { valid: false; error: string }

export function getMoveCountError(count: number): string | null {
  if (count < MIN_MOVES) {
    return `At least ${MIN_MOVES} moves are required.`
  }

  if (count % 2 !== 1) {
    return "The number of moves must be odd."
  }

  return null
}

export function moveNameKey(name: string): string {
  return name.trim().toLowerCase()
}

export function validateMoves(moves: readonly Move[]): ValidationResult {
  const countError = getMoveCountError(moves.length)

  if (countError) {
    return { valid: false, error: countError }
  }

  const names = new Set<string>()
  const normalized: Move[] = []

  for (const move of moves) {
    const key = moveNameKey(move.name)

    if (!key) {
      return {
        valid: false,
        error: "Move names cannot be empty.",
      }
    }

    if (names.has(key)) {
      return {
        valid: false,
        error: "Move names must be unique.",
      }
    }

    names.add(key)

    const name = move.name.trim()

    normalized.push(name === move.name ? move : { ...move, name })
  }

  return {
    valid: true,
    moves: normalized,
  }
}
