import * as React from "react"
import { cn } from "@/lib/utils"
import { ChevronDown } from "lucide-react"

export interface SelectProps
    extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label?: string
    error?: string
    options: { value: string; label: string }[]
}

const NeoSelect = React.forwardRef<HTMLSelectElement, SelectProps>(
    ({ className, label, error, options, ...props }, ref) => {
        return (
            <div className="flex flex-col gap-1.5 w-full">
                {label && (
                    <label className="text-xs font-bold uppercase tracking-wider text-foreground/80">
                        {label}
                    </label>
                )}
                <div className="relative">
                    <select
                        className={cn(
                            "flex h-12 w-full appearance-none border-2 border-foreground bg-surface px-3 py-2 text-sm font-bold shadow-sm focus-visible:outline-none focus:bg-yellow-50 disabled:cursor-not-allowed disabled:opacity-50 transition-colors",
                            error ? "border-secondary bg-red-50" : "",
                            className
                        )}
                        ref={ref}
                        {...props}
                    >
                        {options.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-3.5 h-4 w-4 pointer-events-none opacity-50" />
                </div>
                {error && (
                    <span className="text-xs font-bold text-secondary uppercase">
                        {error}
                    </span>
                )}
            </div>
        )
    }
)
NeoSelect.displayName = "NeoSelect"

export { NeoSelect }
