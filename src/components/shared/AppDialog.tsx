import { useRef, type ReactNode } from "react"

import { buttonVariants } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import { cn } from "@/lib/utils"

import type { AppIcon } from "@/lib/icons"

interface AppDialogProps {
  title: string
  triggerLabel?: string
  description?: string
  icon: AppIcon
  children: ReactNode
  action?: ReactNode
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export function AppDialog({
  title,
  triggerLabel,
  description,
  icon: Icon,
  children,
  action,
  open,
  onOpenChange,
}: AppDialogProps) {

  const titleRef = useRef<HTMLHeadingElement>(null)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger
        className={cn(
          buttonVariants({ variant: "outline", size: "sm" }),
          "cursor-pointer gap-2 px-2 text-xs text-muted-foreground hover:text-foreground sm:text-sm"
        )}
      >
        <Icon className="size-4" aria-hidden="true" />
        {triggerLabel ?? title}
      </DialogTrigger>
      <DialogContent
        initialFocus={titleRef}
        showCloseButton={false}
        {...(!description && { "aria-describedby": undefined })}
        className="flex max-h-[85dvh] w-[calc(100%_-_2rem)] max-w-[360px] flex-col gap-0 overflow-hidden rounded-2xl bg-background p-0 shadow-xl sm:max-w-[360px]"
      >
        <div className="dialog-body min-h-0 overflow-y-auto px-4 py-4">
          <DialogHeader className="items-center gap-1 text-center sm:text-center">
            <div className="mb-1 flex size-10 items-center justify-center rounded-lg border bg-muted">
              <Icon
                className="size-5"
                stroke={1.8}
                aria-hidden="true"
              />
            </div>

            <DialogTitle
              ref={titleRef}
              tabIndex={-1}
              className="text-base tracking-tight outline-none"
            >
              {title}
            </DialogTitle>

            {description && (
              <DialogDescription className="text-sm leading-5 text-muted-foreground">
                {description}
              </DialogDescription>
            )}
          </DialogHeader>

          <div className="mt-4">{children}</div>
        </div>

        <footer className="flex shrink-0 gap-2 border-t border-border bg-muted/30 px-4 py-3">
          <DialogClose
            className={cn(
              buttonVariants({
                variant: action ? "outline" : "default",
              }),
              "flex-1 cursor-pointer"
            )}
          >
            {action ? "Cancel" : "Close"}
          </DialogClose>

          {action}
        </footer>
      </DialogContent>
    </Dialog>
  )
}