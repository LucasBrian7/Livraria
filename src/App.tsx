import "./App.css"
import BookForm from "./components/BookForm"
import BookList from "./components/BookList"
import { useBooks } from "./hooks/useBooks"

export default function App() {
  const { books, loading, error, addBook, deleteBook, toggleStatus } = useBooks()

  return (
    <div className="container">
      <h1>📚 Catálogo de Livros</h1>

      <BookForm onAdd={addBook} />

      {loading && <p className="loading">Carregando...</p>}
      {error && <p className="error">{error}</p>}

      <BookList
        books={books}
        onDelete={deleteBook}
        onToggle={toggleStatus}
      />
    </div>
  )
}