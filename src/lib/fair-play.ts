import { getComputerMove } from "@/lib/game-logic"

import type { Move, RoundProof } from "@/types/game"

const encoder = new TextEncoder()

const algorithm = {
  name: "HMAC",
  hash: "SHA-256",
}

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join(
    ""
  )
}

export async function prepareRound(
  moves: readonly Move[]
): Promise<RoundProof> {
  const computerMove = getComputerMove(moves)

  const rawKey = crypto.getRandomValues(new Uint8Array(32))

  const key = await crypto.subtle.importKey("raw", rawKey, algorithm, false, [
    "sign",
  ])

  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(computerMove.name)
  )

  return {
    computerMove,
    secretKey: toHex(rawKey),
    hmac: toHex(new Uint8Array(signature)),
  }
}
