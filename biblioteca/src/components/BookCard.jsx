import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function BookCard({ book, onLoan, onReserve }) {
  const { title, author, genre, pages, available } = book

  return (
    <Card className="group transition-shadow hover:shadow-lg">
      <div className="flex h-32 items-center justify-center overflow-hidden rounded-md bg-secondary">
        <span className="text-5xl transition-transform duration-300 group-hover:scale-125">
          📖
        </span>
      </div>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <p className="text-sm text-muted-foreground">{author}</p>
      </CardHeader>
      <CardContent className="flex flex-wrap items-center gap-2">
        <Badge variant="secondary">{genre}</Badge>
        <span className="text-sm">{pages} páginas</span>
        <Badge variant={available ? "default" : "destructive"}>
          {available ? "Disponível" : "Emprestado"}
        </Badge>
      </CardContent>
      <CardFooter className="gap-2">
        <Button disabled={!available} onClick={() => onLoan(book)}>
          {available ? "Emprestar" : "Emprestado"}
        </Button>
        {!available && (
          <Button variant="outline" onClick={() => onReserve(book)}>
            Reservar
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}