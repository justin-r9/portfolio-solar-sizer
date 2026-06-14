import * as React from "react"
import { cn } from "@/lib/utils"

export interface InputProps
    extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string
    error?: string
}

const NeoInput = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, type, label, error, ...props }, ref) => {
        return (
            <div className="flex flex-col gap-1.5 w-full">
                {label && (
                    <label className="text-xs font-bold uppercase tracking-wider text-foreground/80">
                        {label}
                    </label>
                )}
                <input
                    type={type}
                    className={cn(
                        "flex h-12 w-full border-2 border-foreground bg-surface px-3 py-2 text-base font-bold placeholder:text-muted-foreground focus-visible:outline-none focus-visible:bg-yellow-50 disabled:cursor-not-allowed disabled:opacity-50 transition-colors tabular-nums",
                        error ? "border-secondary bg-red-50" : "",
                        className
                    )}
                    ref={ref}
                    {...props}
                />
                {error && (
                    <span className="text-xs font-bold text-secondary uppercase animate-pulse">
                        {error}
                    </span>
                )}
            </div>
        )
    }
)
NeoInput.displayName = "NeoInput"

export { NeoInput }
