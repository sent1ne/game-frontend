import type { Ref } from "react"

import {
    closestCenter,
    DndContext,
    type DragEndEvent,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
} from "@dnd-kit/core"

import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
} from "@dnd-kit/sortable"

import type { Move } from "@/types/game"

import { SortableMove } from "./SortableMove"

interface SortableMoveListProps {
    ref: Ref<HTMLUListElement>
    moves: Move[]
    canRemove: boolean
    onChange: (move: Move) => void
    onRemove: (id: string) => void
    onReorder: (moves: Move[]) => void
}

export default function SortableMoveList({
    ref,
    moves,
    canRemove,
    onChange,
    onRemove,
    onReorder,
}: SortableMoveListProps) {
    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 5,
            },
        }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    )

    function handleDragEnd({
        active,
        over,
    }: DragEndEvent) {
        if (!over || active.id === over.id) return

        const from = moves.findIndex(
            (move) => move.id === active.id
        )

        const to = moves.findIndex(
            (move) => move.id === over.id
        )

        if (from === -1 || to === -1) return

        onReorder(arrayMove(moves, from, to))
    }

    return (
        <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
        >
            <SortableContext
                items={moves}
                strategy={verticalListSortingStrategy}
            >
                <ul
                    ref={ref}
                    aria-label="Game moves"
                    tabIndex={0}
                    className="settings-moves -mx-1 flex max-h-[8.25rem] flex-col gap-2 overflow-x-hidden overflow-y-auto overscroll-contain rounded-lg p-1 focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none"
                >
                    {moves.map((move, index) => (
                        <SortableMove
                            key={move.id}
                            move={move}
                            index={index}
                            canRemove={canRemove}
                            onChange={onChange}
                            onRemove={onRemove}
                        />
                    ))}
                </ul>
            </SortableContext>
        </DndContext>
    )
}