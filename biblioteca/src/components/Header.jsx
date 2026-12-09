import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function Header({ libraryName, loanCount, theme, onToggleTheme }) {
  return (
    <header className="border-b border-border bg-purple-100 dark:bg-blue-950">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 p-4">
        <div>
          <h1 className="text-xl font-bold"> {libraryName}</h1>
          <p className="hidden text-sm text-muted-foreground sm:inline">
           Biblioteca de livros clássicos gratuitos
          </p>
        </div>
        <div className="flex items-center gap-3">
         <Badge variant="secondary">{`Empréstimos (${loanCount})`}</Badge>
          <Button variant="outline" size="sm" onClick={onToggleTheme}>
            {theme === "light" ? "Modo escuro" : "Modo claro"}
          </Button>
        </div>
      </div>
    </header>
  )
}