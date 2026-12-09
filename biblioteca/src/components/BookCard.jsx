import { useEffect, useState } from "react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { checkAvailability } from "@/lib/avaliacao"
import { demonstrarOrdem } from "@/lib/ordem"

const MESSAGES = {
  loading: "Consultando...",
  available: "Disponível para empréstimo",
  unavailable: "Indisponível no momento",
}

export default function BookCard({ book, onLoan, onReserve }) {
  const { title, author, genre, pages, available } = book
  const [status, setStatus] = useState("idle") 

  useEffect(() => {
    setStatus("idle")
  }, [available])

  async function handleCheck() {
    demonstrarOrdem() 
    setStatus("loading")

    const isAvailable = await checkAvailability(book)
    setStatus(isAvailable ? "available" : "unavailable")
  }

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
      <CardContent className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">{genre}</Badge>
          <span className="text-sm">{pages} páginas</span>
          <Badge variant={available ? "default" : "destructive"}>
            {available ? "Disponível" : "Emprestado"}
          </Badge>
        </div>
        <p role="status" aria-live="polite" className="min-h-5 text-sm font-medium">
          {status !== "idle" && MESSAGES[status]}
        </p>
      </CardContent>
      <CardFooter className="flex-wrap gap-2">
        <Button disabled={!available} onClick={() => onLoan(book)}>
          {available ? "Emprestar" : "Emprestado"}
        </Button>
        {!available && (
          <Button variant="outline" onClick={() => onReserve(book)}>
            Reservar
          </Button>
        )}
        <Button
          variant="secondary"
          disabled={status === "loading"}
          onClick={handleCheck}
        >
          Consultar disponibilidade
        </Button>
      </CardFooter>
    </Card>
  )
}