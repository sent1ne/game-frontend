import * as icons from "@/lib/game-icons"

import type { AppIcon } from "@/lib/icons"

const { rock, paper, scissors, ...additionalIcons } = icons

export const MOVE_ICONS = {
  rock,
  paper,
  scissors,
  ...additionalIcons,
} satisfies Record<string, AppIcon>

export type MoveIconName = keyof typeof MOVE_ICONS

export const MOVE_ICON_NAMES = Object.keys(MOVE_ICONS) as MoveIconName[]

export function getMoveIconLabel(name: MoveIconName): string {
  return name.charAt(0).toUpperCase() + name.slice(1)
}
