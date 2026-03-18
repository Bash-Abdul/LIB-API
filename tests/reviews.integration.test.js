import { describe, beforeEach, test, expect } from "@jest/globals";
import request from 'supertest'
import app from '../app.js'
import { resetBooks } from "../repo/books.repo.js";
import { resetMembers } from "../repo/members.repo.js";
import { resetReview } from "../repo/reviews.repo.js";

beforeEach(() => {
    resetBooks()
    resetMembers()
    resetReview()
})

describe('POST /reviews',  () => {
    test('create review with valid data', async () => {
        const memberData = {
            name: 'Bash Abdul',
            email: 'bash@mail.com',
            membershipType: 'basic'
        }

        const bookData = {
            title: 'Clean Code',
            author: 'Robert Martin',
            isbn: '978-0132350884',
            totalCopies: 2
        }

        const member = await request(app).post('/members').send(memberData)
        const book = await request(app).post('/books').send(bookData)

        const memberId = member.body.data.id
        const bookId = book.body.data.id

        const response = await request(app).post(`/members/${memberId}/borrow`).send({bookId: bookId})

        expect(response.body.message).toBe(`Book with id ${bookId} borrowed successfully`)

        const memberAfter = await request(app).get(`/members/${memberId}`)

        expect(memberAfter.body.data.borrowedBooks[0].bookId).toBe(bookId)

        const review = await request(app).post('/reviews').send({
            bookId: bookId,
            memberId: memberId,
            rating: 5,
            comment: 'Pretty good read'
        })

        expect(review.status).toBe(201)
        expect(review.body.message).toBe('Review created successfully')
        expect(review.body.success).toBe(true)
    })

    test('return 404 if member not found', async () => {
        const memberData = {
            name: 'Bash Abdul',
            email: 'bash@mail.com',
            membershipType: 'basic'
        }

        const bookData = {
            title: 'Clean Code',
            author: 'Robert Martin',
            isbn: '978-0132350884',
            totalCopies: 2
        }

        const member = await request(app).post('/members').send(memberData)
        const book = await request(app).post('/books').send(bookData)

        const memberId = member.body.data.id
        const bookId = book.body.data.id

        const response = await request(app).post(`/members/${memberId}/borrow`).send({bookId: bookId})

        expect(response.body.message).toBe(`Book with id ${bookId} borrowed successfully`)


        const review = await request(app).post('/reviews').send({
            bookId: bookId,
            memberId: 999,
            rating: 5,
            comment: 'Pretty good read'
        })

        expect(review.status).toBe(404)
        expect(review.body.error.message).toBe('member not found')
    })

    test('return 404 if book not found', async () => {
        const memberData = {
            name: 'Bash Abdul',
            email: 'bash@mail.com',
            membershipType: 'basic'
        }

        const bookData = {
            title: 'Clean Code',
            author: 'Robert Martin',
            isbn: '978-0132350884',
            totalCopies: 2
        }

        const member = await request(app).post('/members').send(memberData)
        const book = await request(app).post('/books').send(bookData)

        const memberId = member.body.data.id
        const bookId = book.body.data.id

        const response = await request(app).post(`/members/${memberId}/borrow`).send({bookId: bookId})

        expect(response.body.message).toBe(`Book with id ${bookId} borrowed successfully`)


        const review = await request(app).post('/reviews').send({
            bookId: 999,
            memberId: memberId,
            rating: 5,
            comment: 'Pretty good read'
        })

        expect(review.status).toBe(404)
        expect(review.body.error.message).toBe('book not found')
    })

    test('return 409 if book cannot be found in members book history', async () => {
        const memberData = {
            name: 'Bash Abdul',
            email: 'bash@mail.com',
            membershipType: 'basic'
        }

        const bookData = {
            title: 'Clean Code',
            author: 'Robert Martin',
            isbn: '978-0132350884',
            totalCopies: 2
        }

        const member = await request(app).post('/members').send(memberData)
        const book = await request(app).post('/books').send(bookData)

        const memberId = member.body.data.id
        const bookId = book.body.data.id

        
        const review = await request(app).post('/reviews').send({
            bookId: bookId,
            memberId: memberId,
            rating: 5,
            comment: 'Pretty good read'
        })

        expect(review.status).toBe(404)
        expect(review.body.error.message).toBe('never borrowed this book')

        // const response = await request(app).post(`/members/${memberId}/borrow`).send({bookId: bookId})

        // expect(response.body.message).toBe(`Book with id ${bookId} borrowed successfully`)
    })

    test('return 409 if book has already been reviewed', async () =>{
        const memberData = {
            name: 'Bash Abdul',
            email: 'bash@mail.com',
            membershipType: 'basic'
        }

        const bookData = {
            title: 'Clean Code',
            author: 'Robert Martin',
            isbn: '978-0132350884',
            totalCopies: 2
        }

        const member = await request(app).post('/members').send(memberData)
        const book = await request(app).post('/books').send(bookData)

        const memberId = member.body.data.id
        const bookId = book.body.data.id

        const response = await request(app).post(`/members/${memberId}/borrow`).send({bookId: bookId})

        expect(response.body.message).toBe(`Book with id ${bookId} borrowed successfully`)

        const memberAfter = await request(app).get(`/members/${memberId}`)

        expect(memberAfter.body.data.borrowedBooks[0].bookId).toBe(bookId)

        await request(app).post('/reviews').send({
            bookId: bookId,
            memberId: memberId,
            rating: 5,
            comment: 'Pretty good read'
        })

        const review = await request(app).post('/reviews').send({
            bookId: bookId,
            memberId: memberId,
            rating: 5,
            comment: 'Pretty good read'
        })

        expect(review.status).toBe(409)
        expect(review.body.error.message).toBe('member already reviewed this book')
    } )
})


describe('DELETE /:id', () => {
  test('delete review', async () => {
    const memberData = {
        name: 'Bash Abdul',
        email: 'bash@mail.com',
        membershipType: 'basic'
    }

    const bookData = {
        title: 'Clean Code',
        author: 'Robert Martin',
        isbn: '978-0132350884',
        totalCopies: 2
    }

    const member = await request(app).post('/members').send(memberData)
    const book = await request(app).post('/books').send(bookData)

    const memberId = member.body.data.id
    const bookId = book.body.data.id

    const response = await request(app).post(`/members/${memberId}/borrow`).send({bookId: bookId})

    expect(response.body.message).toBe(`Book with id ${bookId} borrowed successfully`)

    const memberAfter = await request(app).get(`/members/${memberId}`)

    expect(memberAfter.body.data.borrowedBooks[0].bookId).toBe(bookId)

    const review = await request(app).post('/reviews').send({
        bookId: bookId,
        memberId: memberId,
        rating: 5,
        comment: 'Pretty good read'
    })

    expect(review.status).toBe(201)

   const deleteReview = await request(app).delete(`/reviews/${review.body.data.id}`)

   expect(deleteReview.status).toBe(204)
  })


  test('return 404 if review cannot be found', async () => {
    const memberData = {
        name: 'Bash Abdul',
        email: 'bash@mail.com',
        membershipType: 'basic'
    }

    const bookData = {
        title: 'Clean Code',
        author: 'Robert Martin',
        isbn: '978-0132350884',
        totalCopies: 2
    }

    const member = await request(app).post('/members').send(memberData)
    const book = await request(app).post('/books').send(bookData)

    const memberId = member.body.data.id
    const bookId = book.body.data.id

    const response = await request(app).post(`/members/${memberId}/borrow`).send({bookId: bookId})

    expect(response.body.message).toBe(`Book with id ${bookId} borrowed successfully`)

    const memberAfter = await request(app).get(`/members/${memberId}`)

    expect(memberAfter.body.data.borrowedBooks[0].bookId).toBe(bookId)

    // const review = await request(app).post('/reviews').send({
    //     bookId: bookId,
    //     memberId: memberId,
    //     rating: 5,
    //     comment: 'Pretty good read'
    // })

   const deleteReview = await request(app).delete(`/reviews/${999}`)

   expect(deleteReview.status).toBe(404)
   expect(deleteReview.body.error.message).toBe('review not found')

  })
})
