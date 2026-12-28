import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

import { GripIcon, TrashIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

import { MoveIconPicker } from "./MoveIconPicker"

import type { Move } from "@/types/game"

interface SortableMoveProps {
    move: Move
    index: number
    canRemove: boolean
    onChange: (move: Move) => void
    onRemove: (id: string) => void
}

export function SortableMove({
    move,
    index,
    canRemove,
    onChange,
    onRemove,
}: SortableMoveProps) {
    const {
        attributes,
        listeners,
        setNodeRef,
        setActivatorNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({
        id: move.id,
    })

    const label = move.name.trim() || `move ${index + 1}`

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    }

    return (
        <li
            ref={setNodeRef}
            style={style}
            className={cn(
                "relative flex shrink-0 items-center gap-2 rounded-lg",
                isDragging && "z-10 bg-background shadow-md"
            )}
        >
            <button
                ref={setActivatorNodeRef}
                type="button"
                {...attributes}
                {...listeners}
                aria-label={`Reorder ${label}`}
                className="flex h-9 w-6 shrink-0 cursor-grab touch-none items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground active:cursor-grabbing"
            >
                <GripIcon
                    className="size-4"
                    aria-hidden="true"
                />
            </button>

            <MoveIconPicker
                value={move.icon}
                onChange={(icon) =>
                    onChange({ ...move, icon })
                }
            />

            <Input
                value={move.name}
                aria-label={`Move ${index + 1}`}
                placeholder="Move name"
                onChange={(event) =>
                    onChange({
                        ...move,
                        name: event.target.value,
                    })
                }
                className="h-9 min-w-0 flex-1 rounded-lg bg-input/30"
            />

            <Button
                type="button"
                variant="ghost"
                size="icon"
                disabled={!canRemove}
                aria-label={`Delete ${label}`}
                onClick={() => onRemove(move.id)}
                className="size-8 shrink-0 cursor-pointer text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
            >
                <TrashIcon
                    className="size-4"
                    aria-hidden="true"
                />
            </Button>
        </li>
    )
}