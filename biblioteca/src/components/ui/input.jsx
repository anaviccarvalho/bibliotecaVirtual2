import { cn } from "@/lib/utils"

export function Input({ className, ...props }) {
  return (
    <input
      className={cn("h-9 w-full rounded-md border border-border bg-transparent px-3 text-sm outline-none transition hover:border-primary focus:border-primary focus:ring-2 focus:ring-primary/60", className)}
      {...props}
    />
  )
}
