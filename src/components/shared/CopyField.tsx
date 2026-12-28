import { useId } from "react"

import {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupInput,
} from "@/components/ui/input-group"

import { useCopyToClipboard } from "@/hooks/useCopyToClipboard"

import { CheckIcon, CopyIcon } from "@/lib/icons"

interface CopyFieldProps {
    label: string
    value?: string
    placeholder?: string
}

export function CopyField({
    label,
    value,
    placeholder,
}: CopyFieldProps) {
    const id = useId()

    const { copy, isCopied, isError } =
        useCopyToClipboard(value)

    const hasValue = value !== undefined

    return (
        <div className="flex min-w-0 flex-col gap-1.5">
            <label
                htmlFor={id}
                className="text-xs font-medium"
            >
                {label}
            </label>

            <InputGroup className="h-9 rounded-lg bg-input/30">
                <InputGroupInput
                    id={id}
                    value={value ?? ""}
                    placeholder={placeholder}
                    disabled={!hasValue}
                    readOnly
                    spellCheck={false}
                    className="min-w-0 font-mono text-xs text-muted-foreground md:text-xs"
                />

                {hasValue && (
                    <InputGroupAddon align="inline-end">
                        <InputGroupButton
                            type="button"
                            size="icon-xs"
                            aria-label={`Copy ${label}`}
                            onClick={copy}
                            className="cursor-pointer"
                        >
                            {isCopied ? (
                                <CheckIcon className="size-3.5 text-green-500" />
                            ) : (
                                <CopyIcon className="size-3.5" />
                            )}
                        </InputGroupButton>
                    </InputGroupAddon>
                )}
            </InputGroup>

            <span role="status" className="sr-only">
                {isCopied && "Copied to clipboard"}
            </span>

            {isError && (
                <p role="alert" className="text-xs text-destructive">
                    Select the text to copy it manually.
                </p>
            )}
        </div>
    )
}