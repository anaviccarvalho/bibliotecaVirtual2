import { books, genres } from "@/data/books"

export default function App() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Biblioteca</h1>
      <p>{books.length} livros e {genres.length} gêneros</p>
    </div>
  )
}