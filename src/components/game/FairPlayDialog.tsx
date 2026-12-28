import { AppDialog } from "@/components/shared/AppDialog"
import { CopyField } from "@/components/shared/CopyField"

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"

import { LockIcon } from "@/lib/icons"
import { formatRound } from "@/lib/format-round"

import type {
  NextRound,
  RoundResult,
} from "@/types/game"

interface FairPlayDialogProps {
  nextRound: NextRound
  lastRound: RoundResult | null
}

function RoundDetails({
  round,
}: {
  round: NextRound | RoundResult
}) {
  const result = "status" in round ? null : round

  return (
    <div className="flex flex-col gap-3">
      <CopyField
        label="HMAC-SHA256"
        value={round.hmac}
        placeholder="HMAC unavailable"
      />

      <CopyField
        label="Computer move"
        value={result?.computerMove.name}
        placeholder="Hidden until you play"
      />

      <CopyField
        label="Secret key (HEX)"
        value={result?.secretKey}
        placeholder="Hidden until you play"
      />

      <p className="text-xs leading-relaxed text-muted-foreground">
        {result
          ? "Calculate HMAC-SHA256 using the move as UTF-8 text and the secret key as hex. Compare the result with your saved HMAC."
          : "Save the HMAC before choosing your move. The computer's move and secret key will be revealed after the round is complete."}
      </p>
    </div>
  )
}

export function FairPlayDialog({
  nextRound,
  lastRound,
}: FairPlayDialogProps) {
  const currentRound = lastRound ?? nextRound

  return (
    <AppDialog
      title="Fair play verification"
      icon={LockIcon}
      description="The computer selects its move before you play."
    >
      <Tabs
        key={nextRound.number}
        defaultValue="current"
        className="gap-4"
      >
        <TabsList className="w-full">
          <TabsTrigger
            value="current"
            className="flex-1 cursor-pointer"
          >
            Round {formatRound(currentRound.number)}
          </TabsTrigger>

          <TabsTrigger
            value="upcoming"
            disabled={!lastRound}
            className="flex-1 cursor-pointer"
          >
            Next round
          </TabsTrigger>
        </TabsList>

        <TabsContent value="current">
          <RoundDetails round={currentRound} />
        </TabsContent>

        <TabsContent value="upcoming">
          <RoundDetails round={nextRound} />
        </TabsContent>
      </Tabs>
    </AppDialog>
  )
}