import { useState } from 'react'

export default function ReservationForm({ book, onSubmit, onCancel }) {
  const [email, setEmail] = useState('')

  if (!book) return null

  function handleSubmit(e) {
    e.preventDefault()
    if (!email.trim()) return
    onSubmit({ book, email })
    setEmail('')
  }

  return (
    <div className="rounded-lg border bg-card p-4 shadow-sm">
      <h2 className="mb-2 text-lg font-semibold">Reservar Livro</h2>
      <p className="mb-4 text-sm text-muted-foreground">
        Reservando: <strong>{book.title}</strong>
      </p>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="email"
          required
          placeholder="Seu e-mail para aviso"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-md border bg-background px-3 py-2 text-sm"
        />
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-md border px-3 py-1.5 text-sm"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground"
          >
            Confirmar
          </button>
        </div>
      </form>
    </div>
  )
}
