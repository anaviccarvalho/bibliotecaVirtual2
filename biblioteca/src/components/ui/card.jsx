import { cn } from "@/lib/utils"

export function Card({ className, ...props }) {
  return <div className={cn("flex flex-col gap-4 rounded-xl border border-border bg-card p-4 text-card-foreground shadow-sm", className)} {...props} />
}
export function CardHeader({ className, ...props }) {
  return <div className={cn("flex flex-col gap-1", className)} {...props} />
}
export function CardTitle({ className, ...props }) {
  return <h3 className={cn("font-semibold leading-tight", className)} {...props} />
}
export function CardContent({ className, ...props }) {
  return <div className={cn(className)} {...props} />
}
export function CardFooter({ className, ...props }) {
  return <div className={cn("flex items-center", className)} {...props} />
}
