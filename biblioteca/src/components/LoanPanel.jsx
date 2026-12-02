import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"

export default function LoanPanel({ loans, onReturn }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Empréstimos ativos ({loans.length})</CardTitle>
      </CardHeader>
      <CardContent>
        {loans.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Nenhum livro emprestado no momento.
          </p>
        ) : (
          <ScrollArea className="h-48">
            <ul className="space-y-3 pr-3">
              {loans.map((book) => {
                const { id, title, author } = book
                return (
                  <li key={id} className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{title}</p>
                      <p className="truncate text-xs text-muted-foreground">{author}</p>
                    </div>
                    <Button size="sm" variant="outline" onClick={() => onReturn(book)}>
                      Devolver
                    </Button>
                  </li>
                )
              })}
            </ul>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  )
}