import { Router } from 'express'
// import * as bookController from '../controller/book.controller.js'
import validate from '../middleware/validate.js'
import { createBookSchema, updateBookSchema } from '../validator/books.validator.js'


export function createBookRouter(bookController) {
    const router = Router()

    router.get('/', bookController.getAllBooks)
    router.post('/', validate(createBookSchema), bookController.createBook)
    router.get('/:id', bookController.getBook)
    router.delete('/:id', bookController.deleteBook)
    router.patch('/:id', validate(updateBookSchema), bookController.updateBook)

    return router
}

