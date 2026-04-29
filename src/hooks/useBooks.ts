import { useEffect, useState } from "react"
import type { Book } from "../types/Book"
import { bookService } from "../services/bookService"

export function useBooks() {
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchBooks = async () => {
    setLoading(true)
    try {
      const data = await bookService.getAll()
      setBooks(data)
    } catch {
      setError("Erro ao carregar livros")
    } finally {
      setLoading(false)
    }
  }

  const addBook = async (book: Book) => {
    try {
      const newBook = await bookService.create(book)
      setBooks((prev) => [...prev, newBook])
    } catch {
      setError("Erro ao adicionar livro")
    }
  }

  const deleteBook = async (id: string) => {
    try {
      await bookService.remove(id)
      setBooks((prev) => prev.filter((b) => b._id !== id))
    } catch {
      setError("Erro ao remover livro")
    }
  }

  const toggleStatus = async (book: Book) => {
    if (!book._id) return

    const updated: Book = {
      ...book,
      status: book.status === "Lido" ? "Não lido" : "Lido",
    }

    try {
      await bookService.update(book._id, updated)

      setBooks((prev) =>
        prev.map((b) => (b._id === book._id ? updated : b))
      )
    } catch {
      setError("Erro ao atualizar status")
    }
  }

  useEffect(() => {
    const load = async () => {
      await fetchBooks()
    }
    load()
  }, [])

  return {
    books,
    loading,
    error,
    addBook,
    deleteBook,
    toggleStatus,
  }
}