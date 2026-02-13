import * as React from "react"
import { cn } from "@/lib/utils"

const NeoCard = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
    <div
        ref={ref}
        className={cn(
            "border-2 border-foreground bg-white p-6 shadow-hard text-foreground",
            className
        )}
        {...props}
    />
))
NeoCard.displayName = "NeoCard"

export { NeoCard }
