import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

function validateEmail(value) {
  const email = value.trim()
  if (email === "") return "Digite seu e-mail para continuar."

  const at = email.indexOf("@")
  const dotAfterAt = email.indexOf(".", at + 1)
  const valid = at > 0 && dotAfterAt > at + 1 && dotAfterAt < email.length - 1
  if (!valid) return "Digite um e-mail válido, como nome@dominio.com."

  return ""
}

export default function ReservationForm({ book, onSubmit, onCancel, confirmation }) {
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")

  function handleChange(event) {
    setEmail(event.target.value)
    if (error) setError("") 
  }

  function handleSubmit(event) {
    event.preventDefault()

    const message = validateEmail(email)
    if (message) {
      setError(message)
      return
    }

    onSubmit({ book, email: email.trim() })
    setEmail("")
    setError("")
  }

  function handleCancel() {
    setEmail("")
    setError("")
    onCancel()
  }

  if (!book) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Reserva</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {confirmation && (
            <p role="status" className="rounded-md bg-secondary p-2 text-sm font-medium">
              ✅ {confirmation}
            </p>
          )}
          <p className="text-sm text-muted-foreground">
            Clique em "Reservar" em um livro emprestado.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{`Reservar "${book.title}"`}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} noValidate className="space-y-3">
          <div className="space-y-1">
            <Label htmlFor="email">Seu e-mail</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={handleChange}
              placeholder="voce@email.com"
              aria-invalid={error ? "true" : "false"}
              aria-describedby={error ? "email-error" : undefined}
            />
            {error && (
              <p id="email-error" role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
          </div>
          <div className="flex gap-2">
            <Button type="submit">Confirmar</Button>
            <Button type="button" variant="outline" onClick={handleCancel}>
              Cancelar
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}