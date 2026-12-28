import { useEffect, useState } from "react"

import { DEFAULT_MOVES } from "@/constants/moves"

import { prepareRound } from "@/lib/fair-play"
import { getOutcome } from "@/lib/game-logic"

import type { Move, NextRound, RoundProof, RoundResult } from "@/types/game"

type PendingRound =
  { status: "preparing" | "error" } | { status: "ready"; proof: RoundProof }

interface GameState {
  moves: Move[]
  pending: PendingRound
  lastRound: RoundResult | null
}

function createGame(moves: Move[]): GameState {
  return {
    moves,
    pending: { status: "preparing" },
    lastRound: null,
  }
}

export function useGame() {
  const [game, setGame] = useState(() => createGame(DEFAULT_MOVES))

  const { moves, pending, lastRound } = game

  const number = (lastRound?.number ?? 0) + 1

  useEffect(() => {
    if (pending.status !== "preparing") return

    let cancelled = false

    function finish(next: PendingRound) {
      if (cancelled) return

      setGame((current) =>
        current.pending === pending ? { ...current, pending: next } : current
      )
    }

    prepareRound(moves).then(
      (proof) => finish({ status: "ready", proof }),
      () => finish({ status: "error" })
    )

    return () => {
      cancelled = true
    }
  }, [moves, pending])

  function play(playerMove: Move) {
    if (pending.status !== "ready") return

    const { proof } = pending

    setGame((current) => {
      if (current.pending !== pending) {
        return current
      }

      return {
        moves,
        lastRound: {
          ...proof,
          number,
          playerMove,
          outcome: getOutcome(moves, playerMove.id, proof.computerMove.id),
        },
        pending: { status: "preparing" },
      }
    })
  }

  function updateMoves(moves: Move[]) {
    setGame(createGame(moves))
  }

  function retry() {
    setGame((current) =>
      current.pending.status === "error"
        ? {
            ...current,
            pending: { status: "preparing" },
          }
        : current
    )
  }

  const nextRound: NextRound =
    pending.status === "ready"
      ? {
          number,
          status: "ready",
          hmac: pending.proof.hmac,
        }
      : {
          number,
          status: pending.status,
        }

  return {
    moves,
    nextRound,
    lastRound,
    play,
    updateMoves,
    retry,
  }
}
