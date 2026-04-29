import type { Book } from "../types/Book"

interface Props {
  book: Book
  onDelete: (id: string) => void
  onToggle: (book: Book) => void
}

export default function BookItem({ book, onDelete, onToggle }: Props) {
  return (
    <li>
      <div className="book-info">
        <strong>{book.title}</strong>
        <span>{book.author}</span>
        <span className="status">{book.status}</span>
      </div>

      <div className="actions">
        <button className="toggle" onClick={() => onToggle(book)}>
          Alternar
        </button>

        <button className="delete" onClick={() => onDelete(book._id!)}>
          Excluir
        </button>
      </div>
    </li>
  )
}