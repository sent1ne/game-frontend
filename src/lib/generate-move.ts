import {
  getMoveIconLabel,
  MOVE_ICON_NAMES,
  type MoveIconName,
} from "@/constants/move-icons"

import { moveNameKey } from "@/lib/validate-moves"

import type { Move } from "@/types/game"

const PREFIXES = ["Golden", "Lunar", "Crimson", "Silent", "Ancient", "Shadow"]

const FANTASY_NAMES = ["Osiris", "Orion", "Nyx", "Astra"]

const SYLLABLES = ["ra", "el", "is", "on", "va", "ri"]

function pickRandom<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)]
}

function generateName(
  icon: MoveIconName,
  usedNames: ReadonlySet<string>
): string {
  const baseName = getMoveIconLabel(icon)

  if (!usedNames.has(moveNameKey(baseName))) {
    return baseName
  }

  const variants = PREFIXES.map((prefix) => `${prefix} ${baseName}`).filter(
    (name) => !usedNames.has(moveNameKey(name))
  )

  if (variants.length > 0) {
    return pickRandom(variants)
  }

  let name = pickRandom(FANTASY_NAMES)

  while (usedNames.has(moveNameKey(name))) {
    name += pickRandom(SYLLABLES)
  }

  return name
}

export function generateMove(moves: readonly Move[]): Move {
  const usedNames = new Set(moves.map((move) => moveNameKey(move.name)))

  const usedIcons = new Set(moves.map((move) => move.icon))

  const availableIcons = MOVE_ICON_NAMES.filter((icon) => !usedIcons.has(icon))

  const icon = pickRandom(
    availableIcons.length > 0 ? availableIcons : MOVE_ICON_NAMES
  )

  return {
    id: crypto.randomUUID(),
    name: generateName(icon, usedNames),
    icon,
  }
}
