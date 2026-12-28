import { useState, type ReactNode } from "react"
import { Command } from "cmdk"

import { buttonVariants } from "@/components/ui/button"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"

import { SearchIcon, type AppIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

interface PickerOption<T> {
    id: string
    label: string
    icon: AppIcon
    value: T
}

interface SearchPickerProps<T> {
    options: readonly PickerOption<T>[]
    onSelect: (value: T) => void
    children: ReactNode
    placeholder: string
    layout?: "list" | "grid"
    selectedId?: string
    disabled?: boolean
}

export function SearchPicker<T>({
    options,
    onSelect,
    children,
    placeholder,
    layout = "list",
    selectedId,
    disabled = false,
}: SearchPickerProps<T>) {
    const [open, setOpen] = useState(false)

    const isGrid = layout === "grid"

    function handleSelect(value: T) {
        setOpen(false)
        onSelect(value)
    }

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger
                type="button"
                disabled={disabled}
                className={cn(
                    buttonVariants({ variant: "outline" }),
                    "cursor-pointer rounded-lg",
                    isGrid
                        ? "size-9 shrink-0 bg-input/30 p-0"
                        : "h-10 w-full justify-between px-3"
                )}
            >
                {children}
            </PopoverTrigger>

            <PopoverContent
                align="start"
                sideOffset={6}
                className={cn(
                    "z-[60] max-w-[calc(100vw_-_2rem)] overflow-hidden rounded-xl p-0",
                    isGrid
                        ? "w-60"
                        : "w-[var(--anchor-width)]"
                )}
            >
                <Command label={placeholder} loop>
                    <div className="flex items-center gap-2 border-b px-3">
                        <SearchIcon
                            className="size-4 shrink-0 text-muted-foreground"
                            aria-hidden="true"
                        />

                        <Command.Input
                            placeholder={placeholder}
                            className="h-10 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                        />
                    </div>

                    <Command.List className="max-h-56 overflow-y-auto overscroll-contain p-1.5">
                        <Command.Empty className="py-5 text-center text-sm text-muted-foreground">
                            No results found.
                        </Command.Empty>

                        <Command.Group
                            className={cn(
                                isGrid &&
                                "[&_[cmdk-group-items]]:grid [&_[cmdk-group-items]]:grid-cols-5 [&_[cmdk-group-items]]:gap-1"
                            )}
                        >
                            {options.map((option) => {
                                const Icon = option.icon
                                const isSelected = selectedId === option.id

                                return (
                                    <Command.Item
                                        key={option.id}
                                        value={option.label}
                                        disabled={disabled}
                                        title={option.label}
                                        onSelect={() => handleSelect(option.value)}
                                        className={cn(
                                            "flex cursor-pointer items-center rounded-md text-sm outline-none select-none",
                                            "transition-colors data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground",
                                            isGrid
                                                ? "aspect-square justify-center"
                                                : "min-h-9 gap-3 px-3 py-2",
                                            isSelected && "bg-muted ring-1 ring-border ring-inset"
                                        )}
                                    >
                                        <Icon
                                            className="size-5 shrink-0"
                                            stroke={1.5}
                                            aria-hidden="true"
                                        />

                                        <span
                                            className={isGrid ? "sr-only" : "truncate"}
                                        >
                                            {option.label}
                                        </span>
                                    </Command.Item>
                                )
                            })}
                        </Command.Group>
                    </Command.List>
                </Command>
            </PopoverContent>
        </Popover>
    )
}