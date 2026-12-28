import type { MoveIconName } from "@/constants/move-icons"

export type Outcome = "win" | "lose" | "draw"

export interface Move {
  id: string
  name: string
  icon: MoveIconName
}

export interface RoundProof {
  computerMove: Move
  secretKey: string
  hmac: string
}

export interface RoundResult extends RoundProof {
  number: number
  playerMove: Move
  outcome: Outcome
}

export type NextRound =
  | {
      number: number
      status: "preparing" | "error"
      hmac?: never
    }
  | {
      number: number
      status: "ready"
      hmac: string
    }
