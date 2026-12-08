import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

export default function ReservationForm({ book, onSubmit, onCancel }) {
  const [email, setEmail] = useState("")

  if (!book) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Reserva</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Clique em "Reservar" em um livro emprestado.
          </p>
        </CardContent>
      </Card>
    )
  }

  function handleSubmit(e) {
    e.preventDefault()
    onSubmit({ book, email })
    setEmail("")
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Reservar "{book.title}"</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="space-y-1">
            <Label htmlFor="email">Seu e-mail</Label>
            <Input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="voce@email.com"
            />
          </div>
          <div className="flex gap-2">
            <Button type="submit">Confirmar</Button>
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancelar
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}