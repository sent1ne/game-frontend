import { getMoveCountError } from "@/lib/validate-moves"

import type { Move, Outcome } from "@/types/game"

const OPPOSITE_OUTCOME: Record<Outcome, Outcome> = {
  win: "lose",
  lose: "win",
  draw: "draw",
}

function assertMoveCount(count: number) {
  const error = getMoveCountError(count)

  if (error) {
    throw new RangeError(error)
  }
}

export function getOutcome(
  moves: readonly Move[],
  playerId: string,
  computerId: string
): Outcome {
  const count = moves.length

  assertMoveCount(count)

  const player = moves.findIndex((move) => move.id === playerId)

  const computer = moves.findIndex((move) => move.id === computerId)

  if (player === -1 || computer === -1) {
    throw new RangeError("Unknown move ID")
  }

  const distance = (player - computer + count) % count

  if (distance === 0) return "draw"

  return distance <= (count - 1) / 2 ? "win" : "lose"
}

export function getOppositeOutcome(outcome: Outcome): Outcome {
  return OPPOSITE_OUTCOME[outcome]
}

export function getComputerMove(moves: readonly Move[]): Move {
  const count = moves.length

  assertMoveCount(count)

  const range = 2 ** 32
  const limit = range - (range % count)

  const sample = new Uint32Array(1)

  do {
    crypto.getRandomValues(sample)
  } while (sample[0] >= limit)

  return moves[sample[0] % count]
}
