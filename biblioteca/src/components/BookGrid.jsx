import BookCard from "@/components/BookCard"

export default function BookGrid({ books, onLoan, onReserve }) {
  if (books.length === 0) {
    return <p className="text-muted-foreground">Nenhum livro neste gênero.</p>
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
      {books.map((book) => (
        <BookCard key={book.id} book={book} onLoan={onLoan} onReserve={onReserve} />
      ))}
    </div>
  )
}