// import * as bookService from '../services/book.service.js'
import asyncHandler from '../utils/asyncHandler.js'


export function createBookController(bookService){
    return {
        getAllBooks: asyncHandler(async (req, res) => {
            const books = await bookService.getBooks()
        
            res.status(200).json({
                success: true,
                data : books
            })
        }),

        createBook: asyncHandler(async (req, res) => {
            const bookData = req.body
            
            // const  { title,
            //     author,
            //     isbn,
            //     totalCopies,
            //     availableCopies} = bookData
        
            const user = await bookService.createBooks(bookData)
        
            res.status(201).json({
                success: true,
                data: user
            })
        }),

        getBook: asyncHandler(async (req, res) => {
            const {id} = req.params
        
            const book = await bookService.getBook(Number(id))
        
            res.status(200).json({
                success: true,
                message: 'book fetched successfully',
                data: book
            })
        }),

        deleteBook: asyncHandler(async (req, res) => {
            const {id} = req.params
        
            await bookService.deleteBook(Number(id))
        
            res.status(204).send()
        }),

        updateBook: asyncHandler(async (req, res) => {
            const {id} = req.params
            const updates = req.body
        
            const book = await bookService.updateBook(Number(id), updates)
        
            res.status(200).json({
                success: true,
                message: `Book with id ${id} updated successfully`,
                data: book
            })
        })
    }
}

// const getAllBooks = asyncHandler(async (req, res) => {
//     const books = await bookService.getBooks()

//     res.status(200).json({
//         success: true,
//         data : books
//     })
// })

// const createBook = asyncHandler(async (req, res) => {
//     const bookData = req.body
    
//     // const  { title,
//     //     author,
//     //     isbn,
//     //     totalCopies,
//     //     availableCopies} = bookData

//     const user = await bookService.createBooks(bookData)

//     res.status(201).json({
//         success: true,
//         data: user
//     })
// })

// const getBook = asyncHandler(async (req, res) => {
//     const {id} = req.params

//     const book = await bookService.getBook(Number(id))

//     res.status(200).json({
//         success: true,
//         message: 'book fetched successfully',
//         data: book
//     })
// })

// const deleteBook = asyncHandler(async (req, res) => {
//     const {id} = req.params

//     await bookService.deleteBook(Number(id))

//     res.status(204).send()
// })

// const updateBook = asyncHandler(async (req, res) => {
//     const {id} = req.params
//     const updates = req.body

//     const book = await bookService.updateBook(Number(id), updates)

//     res.status(200).json({
//         success: true,
//         message: `Book with id ${id} updated successfully`,
//         data: book
//     })
// })

// export {getAllBooks, createBook, getBook, deleteBook, updateBook}