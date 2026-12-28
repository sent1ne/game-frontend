import type { Outcome } from "@/types/game"

interface OutcomeConfig {
  label: string
  cardClassName: string
  textClassName: string
}

export const OUTCOMES = {
  win: {
    label: "You win!",
    cardClassName:
      "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
    textClassName: "text-green-600 dark:text-green-400",
  },

  lose: {
    label: "You lose!",
    cardClassName:
      "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
    textClassName: "text-red-600 dark:text-red-400",
  },

  draw: {
    label: "Draw!",
    cardClassName:
      "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
    textClassName: "text-blue-600 dark:text-blue-400",
  },

  idle: {
    label: "Make your move",
    cardClassName:
      "bg-zinc-100 text-zinc-600 dark:bg-zinc-800/50 dark:text-zinc-400",
    textClassName: "text-muted-foreground",
  },
} satisfies Record<Outcome | "idle", OutcomeConfig>
