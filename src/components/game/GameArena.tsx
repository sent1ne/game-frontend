import { SettingsDialog } from "@/components/settings/SettingsDialog"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

import { useGame } from "@/hooks/useGame"

import { DuelIcon } from "@/lib/icons"
import { formatRound } from "@/lib/format-round"

import { FairPlayDialog } from "./FairPlayDialog"
import { GameBoard } from "./GameBoard"
import { MoveSelector } from "./MoveSelector"
import { RulesDialog } from "./RulesDialog"

export function GameArena() {
  const {
    moves,
    nextRound,
    lastRound,
    play,
    updateMoves,
    retry,
  } = useGame()

  const headerTitle = lastRound
    ? `Next round ${formatRound(nextRound.number)}`
    : "Your turn"

  return (
    <Card className="w-full max-w-md gap-0 overflow-hidden rounded-xl border border-border bg-card py-0 shadow-none ring-0">
      <header className="flex h-14 items-center justify-between gap-3 border-b border-border px-4">
        <div className="flex items-center gap-3">
          <div className="grid size-9 shrink-0 place-items-center rounded-lg border bg-muted/50">
            <DuelIcon
              className="size-5"
              stroke={1.6}
              aria-hidden="true"
            />
          </div>

          <h2 className="text-sm leading-none font-semibold tabular-nums">
            {headerTitle}
          </h2>
        </div>

        <SettingsDialog
          moves={moves}
          onSave={updateMoves}
        />
      </header>

      <CardContent className="p-0">
        <GameBoard
          lastRound={lastRound}
          status={nextRound.status}
        />

        <div className="border-t border-dashed border-border p-4">
          <MoveSelector
            moves={moves}
            onSelect={play}
            disabled={nextRound.status !== "ready"}
          />

          {nextRound.status === "error" && (
            <div className="mt-3 flex items-center justify-between gap-2">
              <p
                role="alert"
                className="text-xs text-destructive"
              >
                Could not prepare the round. Use HTTPS or localhost.
              </p>

              <Button
                type="button"
                size="sm"
                onClick={retry}
              >
                Retry
              </Button>
            </div>
          )}
        </div>
      </CardContent>

      <footer className="flex items-center justify-between gap-2 border-t border-border p-4">
        <FairPlayDialog
          nextRound={nextRound}
          lastRound={lastRound}
        />

        <RulesDialog />
      </footer>
    </Card>
  )
}