const books = [];

export function getAllBooks(){
    return [...books]
}

export function getBookById(id){
    return books.find(b => Number(b.id) === id)
}

export function getBooksByIsbn(isbn){
    return books.find(b => b.isbn === isbn)
}

export function createBooks(data){
    const book = {
        id: books.length + 1,
        ...data,
        availableCopies: data.availableCopies ?? data.totalCopies
    }

    books.push(book)

    return book
}

export function deleteBook(id){
    const bookIndex = books.findIndex(b => b.id === id)

    if (bookIndex === -1) return null

    books.splice(bookIndex, 1)
    return true
}

export function updateBook(id, updates){
    const bookIndex = books.findIndex(b => b.id === id)

    if (bookIndex === -1) return null

    books[bookIndex] = {
        ...books[bookIndex],
        ...updates
    }

    return books[bookIndex]
}


export function resetBooks() {
    books.length = 0
  }