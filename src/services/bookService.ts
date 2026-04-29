import { api } from "../api"
import type { Book } from "../types/Book"

const RESOURCE = "/livros"

export const bookService = {
  async getAll(): Promise<Book[]> {
    const res = await api.get(RESOURCE)
    return res.data
  },

  async create(book: Book): Promise<Book> {
    const res = await api.post(RESOURCE, book)
    return res.data
  },

  async remove(id: string): Promise<void> {
    await api.delete(`${RESOURCE}/${id}`)
  },

  async update(id: string, book: Book): Promise<void> {
    const { _id: _, ...data } = book
    await api.put(`${RESOURCE}/${id}`, data)
  },
}