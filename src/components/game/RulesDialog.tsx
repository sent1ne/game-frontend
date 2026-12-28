import { AppDialog } from "@/components/shared/AppDialog"

import { RulesIcon } from "@/lib/icons"

const RULES = [
  "Choose one of the available moves.",
  "The computer selects its move before you and reveals it after your choice.",
  "Moves follow a circular order. Each move beats the previous half of the other moves and loses to the next half.",
  "If both players choose the same move, the round ends in a draw.",
]

export function RulesDialog() {
  return (
    <AppDialog
      title="Rules of the game"
      triggerLabel="Rules"
      icon={RulesIcon}
    >
      <ol className="list-decimal space-y-3 pl-5 text-sm leading-5 text-muted-foreground">
        {RULES.map((rule) => (
          <li key={rule} className="pl-1">
            {rule}
          </li>
        ))}
      </ol>
    </AppDialog>
  )
}