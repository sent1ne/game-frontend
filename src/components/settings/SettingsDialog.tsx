import { useId, useRef } from "react"

import { AppDialog } from "@/components/shared/AppDialog"
import { Button } from "@/components/ui/button"

import {
  useSettings,
  type SettingsProps,
} from "@/hooks/useSettings"

import {
  PlusIcon,
  RestoreIcon,
  SettingsIcon,
} from "@/lib/icons"

import SortableMoveList from "./SortableMoveList"

export function SettingsDialog(props: SettingsProps) {
  const formId = useId()
  const listRef = useRef<HTMLUListElement>(null)

  const {
    open,
    draftMoves,
    validation,
    canRemove,
    handleOpenChange,
    reorderMoves,
    addMove,
    removeMove,
    updateMove,
    resetMoves,
    saveSettings,
  } = useSettings(props)

  function handleAdd() {
    addMove()

    requestAnimationFrame(() => {
      listRef.current?.lastElementChild?.scrollIntoView({
        block: "nearest",
        behavior: "smooth",
      })
    })
  }

  return (
    <AppDialog
      title="Settings"
      description="Customize and manage your moves"
      icon={SettingsIcon}
      open={open}
      onOpenChange={handleOpenChange}
      action={
        <Button
          type="submit"
          form={formId}
          disabled={!validation.valid}
          className="flex-1 cursor-pointer"
        >
          Save
        </Button>
      }
    >
      <form
        id={formId}
        className="flex flex-col gap-3"
        onSubmit={(event) => {
          event.preventDefault()
          saveSettings()
        }}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium">
            Moves{" "}
            <span className="text-muted-foreground">
              ({draftMoves.length})
            </span>
          </h3>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={resetMoves}
            className="h-7 cursor-pointer gap-1.5 px-2 text-xs text-muted-foreground"
          >
            <RestoreIcon
              className="size-3.5"
              aria-hidden="true"
            />
            Reset
          </Button>
        </div>

        <SortableMoveList
          ref={listRef}
          moves={draftMoves}
          canRemove={canRemove}
          onChange={updateMove}
          onRemove={removeMove}
          onReorder={reorderMoves}
        />

        <Button
          type="button"
          variant="outline"
          onClick={handleAdd}
          className="h-9 w-full cursor-pointer gap-2 rounded-lg border-dashed text-muted-foreground hover:text-foreground"
        >
          <PlusIcon
            className="size-4"
            aria-hidden="true"
          />
          Add move
        </Button>

        {!validation.valid && (
          <p
            role="alert"
            className="text-center text-xs text-destructive"
          >
            {validation.error}
          </p>
        )}
      </form>
    </AppDialog>
  )
}