import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function Header({ libraryName, loanCount, theme, onToggleTheme }) {
  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex max-w-6xl items-center justify-between p-4">
        <h1 className="text-xl font-bold">📚 {libraryName}</h1>
        <div className="flex items-center gap-3">
          <Badge variant="secondary">Empréstimos: {loanCount}</Badge>
          <Button variant="outline" size="sm" onClick={onToggleTheme}>
            {theme === "light" ? "Modo escuro" : "Modo claro"}
          </Button>
        </div>
      </div>
    </header>
  )
}