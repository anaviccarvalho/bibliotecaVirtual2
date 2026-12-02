import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function BookCard({ book, onLoan, onReserve }) {
  const { title, author, genre, pages, available } = book

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <p className="text-sm text-muted-foreground">{author}</p>
      </CardHeader>
      <CardContent className="flex items-center gap-2">
        <Badge variant="secondary">{genre}</Badge>
        <span className="text-sm">{pages} páginas</span>
        <Badge variant={available ? "default" : "destructive"}>
          {available ? "Disponível" : "Emprestado"}
        </Badge>
      </CardContent>
      <CardFooter>
        {available ? (
          <Button onClick={() => onLoan(book)}>Emprestar</Button>
        ) : (
          <Button variant="outline" onClick={() => onReserve(book)}>
            Reservar
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}