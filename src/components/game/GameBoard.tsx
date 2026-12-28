import { getOppositeOutcome } from "@/lib/game-logic"

import {
    ComputerIdleIcon,
    ComputerReadyIcon,
    UnknownMoveIcon,
} from "@/lib/icons"

import { formatRound } from "@/lib/format-round"

import type {
    NextRound,
    RoundResult,
} from "@/types/game"

import { GameResult } from "./GameResult"
import { PlayerCard } from "./PlayerCard"

interface GameBoardProps {
    lastRound: RoundResult | null
    status: NextRound["status"]
}

export function GameBoard({
    lastRound,
    status,
}: GameBoardProps) {
    const ready = status === "ready"

    const placeholderState = ready
        ? "ready"
        : "idle"

    const computerState = lastRound
        ? getOppositeOutcome(lastRound.outcome)
        : placeholderState

    return (
        <div className="flex flex-col gap-6 px-4 py-6 sm:px-6">
            <div className="flex items-center justify-center gap-3">
                <span
                    aria-hidden="true"
                    className="h-px w-10 bg-border"
                />

                <h3 className="text-sm font-medium tracking-wide text-muted-foreground tabular-nums">
                    Round {formatRound(lastRound?.number ?? 1)}
                </h3>

                <span
                    aria-hidden="true"
                    className="h-px w-10 bg-border"
                />
            </div>

            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-4">
                <PlayerCard
                    label="You"
                    move={lastRound?.playerMove}
                    state={lastRound?.outcome ?? "idle"}
                    placeholderIcon={UnknownMoveIcon}
                />

                <span className="text-sm font-semibold tracking-wider text-muted-foreground">
                    VS
                </span>

                <PlayerCard
                    label="Computer"
                    move={lastRound?.computerMove}
                    state={computerState}
                    placeholderIcon={
                        ready
                            ? ComputerReadyIcon
                            : ComputerIdleIcon
                    }
                />
            </div>

            {lastRound || ready ? (
                <GameResult outcome={lastRound?.outcome} />
            ) : (
                <p
                    role="status"
                    className="flex h-7 items-center justify-center text-sm text-muted-foreground"
                >
                    {status === "error"
                        ? "Round unavailable"
                        : "Preparing…"}
                </p>
            )}
        </div>
    )
}