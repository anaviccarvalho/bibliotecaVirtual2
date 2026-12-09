import { useEffect, useState } from 'react'
import { books as initialBooks, genres } from '@/data/books'
import { emit } from '@/lib/eventBus'
import Header from '@/components/Header'
import FilterBar from '@/components/FilterBar'
import BookGrid from '@/components/BookGrid'
import LoanPanel from '@/components/LoanPanel'
import ReservationForm from '@/components/ReservationForm'
import ActivityPanel from '@/components/ActivityPanel'
import Footer from '@/components/Footer'


export default function App() {
  const [books, setBooks] = useState(initialBooks)
  const [loans, setLoans] = useState([])
  const [reservations, setReservations] = useState([])
  const [selectedGenre, setSelectedGenre] = useState('Todos')
  const [reserveBook, setReserveBook] = useState(null)
  const [theme, setTheme] = useState('light')
  const [confirmation, setConfirmation] = useState("")

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  const visibleBooks =
    selectedGenre === 'Todos'
      ? books
      : books.filter(({ genre }) => genre === selectedGenre)

  function handleLoan(book) {
    const { id, title } = book
    if (!book.available) return
    setBooks((prev) =>
      prev.map((b) => (b.id === id ? { ...b, available: false } : b))
    )
    setLoans((prev) => [...prev, book])
    emit('loan', { message: `Empréstimo: ${title}`, bookId: id })
  }

  function handleReturn(book) {
    const { id, title } = book
    setBooks((prev) =>
      prev.map((b) => (b.id === id ? { ...b, available: true } : b))
    )
    setLoans((prev) => prev.filter((b) => b.id !== id))
    emit('return', { message: `Devolução: ${title}`, bookId: id })
  }

  function handleReserve({ book, email }) {
  const { id, title } = book

  setReservations((prev) => [...prev, { bookId: id, email }])
  setReserveBook(null)
  setConfirmation(`Reserva de "${title}" confirmada para ${email}.`)
  emit("reservation", {
    message: `Reserva de "${title}" para ${email}`,
    bookId: id,
  })
}

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header
        libraryName="Biblioteca Virtual Contemporânea"
        loanCount={loans.length}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
      />
      <main className="mx-auto grid max-w-6xl gap-6 p-4 xl:grid-cols-[1fr_320px]">
        <section className="space-y-4">
          <FilterBar
            genres={genres}
            selected={selectedGenre}
            onSelect={setSelectedGenre}
          />
          <BookGrid
            books={visibleBooks}
            onLoan={handleLoan}
            onReserve={setReserveBook}
          />
        </section>
        <aside className="space-y-10 space-">
          <LoanPanel loans={loans} onReturn={handleReturn} />
          <ReservationForm
            book={reserveBook}
            onSubmit={handleReserve}
            onCancel={() => setReserveBook(null)}
          />
          <ActivityPanel />
        </aside>
      </main>
      <Footer />
    </div>
  )
}
