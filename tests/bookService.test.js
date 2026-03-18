import { describe, test, expect, beforeEach } from "@jest/globals";
import { createBookService } from "../services/book.service";
// import { createBooks, getBooks, getBook } from "../services/book.service";
// import { resetBooks } from "../repo/books.repo";


let service 

beforeEach(() => {
  const books = []
  let nextId = 1

  const fakeRepo = {
    getAllBooks() { return books },
    getBookById(id) { return books.find(b => b.id === id) },
    getBooksByIsbn(isbn) { return books.find(b => b.isbn === isbn) },
    createBooks(data) {
        const book = { id: nextId++, ...data, availableCopies: data.totalCopies }
        books.push(book)
        return book
    },
    deleteBook(id) {
        const i = books.findIndex(b => b.id === id)
        books.splice(i, 1)
    },
    updateBook(id, updates) {
        const book = books.find(b => b.id === id)
        if (!book) return null
        Object.assign(book, updates)
        return book
    }
}

service = createBookService(fakeRepo)
})



// beforeEach(() => {
//     resetBooks()
// })

describe('createBooks', () => {
    test('creates a book with valid data', () => {
      // Arrange
      const bookData = {
        title: 'The Pragmatic Programmer',
        author: 'David Thomas',
        isbn: '978-0135957059',
        totalCopies: 3
      }
  
      // Act
      const book = service.createBooks(bookData)
  
      // Assert
      expect(book.id).toBe(1)
      expect(book.title).toBe('The Pragmatic Programmer')
      expect(book.availableCopies).toBe(3)
    })
  
    test('throws 409 when isbn already exists', () => {
      // Arrange: create a book first
      const bookData = {
        title: 'The Pragmatic Programmer',
        author: 'David Thomas',
        isbn: '978-0135957059',
        totalCopies: 3
      }
      service.createBooks(bookData)
  
      // Act and Assert: creating the same isbn should throw
      expect(() => service.createBooks(bookData)).toThrow('a book with this isbn already exists')
    })
  })
  
  describe('getBook', () => {
    test('returns a book by id', () => {
      const book = service.createBooks({
        title: 'Clean Code',
        author: 'Robert Martin',
        isbn: '978-0132350884',
        totalCopies: 2
      })
  
      const found = service.getBook(book.id)
  
      expect(found.title).toBe('Clean Code')
    })
  
    test('throws 404 when book does not exist', () => {
      expect(() => service.getBook(999)).toThrow('no book found')
    })
  })