import { describe, expect, beforeEach, test } from "@jest/globals";
import request from 'supertest'
import app from '../app.js'
import { resetBooks } from "../repo/books.repo.js";
import { resetMembers } from "../repo/members.repo.js";
import { response } from "express";


beforeEach(() => {
    resetBooks();
    resetMembers()
})

describe('POST /books', () => {
    test('creates a book with valid data', async () => {
        const response = await request(app)
            .post('/books')
            .send({
                title: 'The Pragmatic Programmer',
                author: 'David Thomas',
                isbn: '978-0135957059',
                totalCopies: 3
            })

        expect(response.status).toBe(201)
        expect(response.body.success).toBe(true)
        expect(response.body.data.title).toBe('The Pragmatic Programmer')
        expect(response.body.data.availableCopies).toBe(3)
    })

    test('returns 400 when required fields are missing', async () => {
        const response = await request(app)
            .post('/books')
            .send({ title: 'Incomplete Book' })

        expect(response.status).toBe(400)
        expect(response.body.error.code).toBe('VALIDATION_ERROR')
        expect(response.body.error.fields.length).toBeGreaterThan(0)
    })

    test('returns 409 when isbn already exists', async () => {
        const bookData = {
            title: 'The Pragmatic Programmer',
            author: 'David Thomas',
            isbn: '978-0135957059',
            totalCopies: 3
        }

        // create the book first
        await request(app).post('/books').send(bookData)

        // try to create it again
        const response = await request(app).post('/books').send(bookData)

        expect(response.status).toBe(409)
        expect(response.body.error.message).toBe('a book with this isbn already exists')
    })
})

describe('GET /books/:id', () => {
    test('returns a book by id', async () => {
        // first create a book
        const created = await request(app)
            .post('/books')
            .send({
                title: 'Clean Code',
                author: 'Robert Martin',
                isbn: '978-0132350884',
                totalCopies: 2
            })

        const id = created.body.data.id

        const response = await request(app).get(`/books/${id}`)

        expect(response.status).toBe(200)
        expect(response.body.data.title).toBe('Clean Code')
    })

    test('returns 404 when book does not exist', async () => {
        const response = await request(app).get('/books/999')

        expect(response.status).toBe(404)
        expect(response.body.error.message).toBe('no book found')
    })
})


describe('DELETE /books/:id', () => {
    test('delete a book by id', async () => {
        const created = await request(app)
            .post('/books')
            .send({
                title: 'Clean Code',
                author: 'Robert Martin',
                isbn: '978-0132350884',
                totalCopies: 2
            })

        const id = created.body.data.id

        const response = await request(app).delete(`/books/${id}`)

        expect(response.status).toBe(204)
    })

    test('returns 404 when no book exists', async () => {
        const response = await request(app).delete(`/books/999`)

        expect(response.status).toBe(404)
        expect(response.body.error.message).toBe('no book found')
    })

    test('return 409 if books still have borrowed copies', async () => {

        const member = await request(app).post('/members').send({ name: 'Jordan', email: 'jordan@mail.com', membershipType: 'basic' })

        const book = await request(app)
            .post('/books')
            .send({
                title: 'Clean Code',
                author: 'Robert Martin',
                isbn: '978-0132350884',
                totalCopies: 2
            })

        // borrow the book
        await request(app)
            .post(`/members/${member.body.data.id}/borrow`)
            .send({ bookId: book.body.data.id })

        // try to delete it
        const response = await request(app).delete(`/books/${book.body.data.id}`)

        expect(response.status).toBe(409)
        expect(response.body.error.message).toBe('cannot delete book with borrowed copies')
    })
})


describe('PATCH /books/:id', () => {
    test('update a book by id', async () => {
        const book = await request(app).post('/books').send({
            title: 'Clean Code',
            author: 'Robert Martin',
            isbn: '978-0132350884',
            totalCopies: 2
        })

        const id = book.body.data.id

        const response = await request(app).patch(`/books/${id}`).send({
            title: 'Clean Code',
            author: 'Robert Martin New',
            isbn: '978-0132350884',
            totalCopies: 5
        })

        expect(response.status).toBe(200)
        expect(response.body.message).toBe(`Book with id ${id} updated successfully`)
        expect(response.body.data.isbn).toBe('978-0132350884')
    })

    test('returns 404 when book does not exist', async () => {
        const response = await request(app).patch('/books/10').send({
            title: 'Clean Code',
            author: 'Robert Martin New',
            isbn: '978-0132350884',
            totalCopies: 5
        })

        expect(response.status).toBe(404)
        expect(response.body.error.message).toBe('no book found')
    })
})