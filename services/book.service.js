import AppError from '../utils/AppError.js'
// import * as booksRepo from '../repo/books.repo.js'

export function createBookService(booksRepo){
    return {
        getBooks(){
            const books = booksRepo.getAllBooks();
        
            return books
        },

        createBooks(data){
            const bookExists = booksRepo.getBooksByIsbn(data.isbn)
        
            if (bookExists){
                throw new AppError('a book with this isbn already exists', 409)
            }
        
            const book = booksRepo.createBooks(data)
        
            return book
        },
        
        getBook(id){
            const book = booksRepo.getBookById(id);
        
            if (!book){
                throw new AppError('no book found', 404)
            }
        
            return book
        },

        deleteBook(id){
            const book = booksRepo.getBookById(id)
        
            if (!book) {
              throw new AppError('no book found', 404)
            }
          
            if (book.availableCopies < book.totalCopies) {
              throw new AppError('cannot delete book with borrowed copies', 409)
            }
          
            booksRepo.deleteBook(id)
        
            return book
        },

        updateBook(id, updates){
            const book = booksRepo.updateBook(id, updates);
        
            if (!book){
                throw new AppError('no book found', 404)
            }
        
            return book
        }
    }
}

// export function getBooks(){
//     const books = booksRepo.getAllBooks();

//     return books
// }

// export function createBooks(data){
//     const bookExists = booksRepo.getBooksByIsbn(data.isbn)

//     if (bookExists){
//         throw new AppError('a book with this isbn already exists', 409)
//     }

//     const book = booksRepo.createBooks(data)

//     return book
// }

// export function getBook(id){
//     const book = booksRepo.getBookById(id);

//     if (!book){
//         throw new AppError('no book found', 404)
//     }

//     return book
// }

// export function deleteBook(id){
//     const book = booksRepo.getBookById(id)

//     if (!book) {
//       throw new AppError('no book found', 404)
//     }
  
//     if (book.availableCopies < book.totalCopies) {
//       throw new AppError('cannot delete book with borrowed copies', 409)
//     }
  
//     booksRepo.deleteBook(id)

//     return book
// }

// export function updateBook(id, updates){
//     const book = booksRepo.updateBook(id, updates);

//     if (!book){
//         throw new AppError('no book found', 404)
//     }

//     return book
// }