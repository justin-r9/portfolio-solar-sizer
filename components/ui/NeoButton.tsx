import * as React from "react"
import { cn } from "@/lib/utils"
import { Loader2 } from "lucide-react"

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline" | "danger"
    isLoading?: boolean
}

const NeoButton = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", isLoading, children, ...props }, ref) => {

        const variants = {
            primary: "bg-primary text-foreground hover:bg-yellow-400 border-foreground",
            secondary: "bg-white text-foreground hover:bg-surface border-foreground",
            outline: "bg-transparent text-foreground border-foreground hover:bg-primary/20",
            danger: "bg-secondary text-white border-foreground hover:bg-red-600",
        }

        return (
            <button
                ref={ref}
                disabled={isLoading || props.disabled}
                className={cn(
                    "relative inline-flex items-center justify-center px-6 py-3 text-sm font-bold uppercase tracking-wider transition-all cursor-pointer group",
                    "border-2 shadow-hard hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-hard-sm active:translate-x-[3px] active:translate-y-[3px] active:shadow-none disabled:opacity-50 disabled:pointer-events-none disabled:shadow-none disabled:translate-x-[2px] disabled:translate-y-[2px]",
                    variants[variant],
                    className
                )}
                {...props}
            >
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {children}
            </button>
        )
    }
)
NeoButton.displayName = "NeoButton"

export { NeoButton }
