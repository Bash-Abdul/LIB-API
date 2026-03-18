import { describe, expect, beforeEach, test } from "@jest/globals";
import request from 'supertest'
import app from '../app.js'
import { resetBooks } from "../repo/books.repo.js";
import { resetMembers } from "../repo/members.repo.js";

beforeEach(() => {
    resetBooks()
    resetMembers()
})


describe('POST /members', () => {
    test('creates a member with valid data', async () => {
        const membersData = {
            name: 'Bash Abdul',
            email: 'bash@mail.com',
            membershipType: 'basic'
        }
        const member = await request(app).post('/members').send(membersData)

        expect(member.status).toBe(201)
        expect(member.body.data.email).toBe('bash@mail.com')
        expect(member.body.success).toBe(true)
    })

    test('returns 400 when required fields are missing', async () => {
        const response = await request(app)
            .post('/members')
            .send({ name: "Bash Abdul" })

        expect(response.status).toBe(400)
        expect(response.body.error.code).toBe('VALIDATION_ERROR')
        expect(response.body.error.fields.length).toBeGreaterThan(0)
    })

    test('returns 409 if email already exists', async () => {
        const membersData = {
            name: 'Bash Abdul',
            email: 'bash@mail.com',
            membershipType: 'basic'
        }

        await request(app).post('/members').send(membersData)

        const member = await request(app).post('/members').send(membersData)

        expect(member.status).toBe(409)
        expect(member.body.error.message).toBe('a member with this email already exists')
    })
})


// GET MEMBER BY ID
describe('GET /members/:id', () => {
    test('return a member by id', async () => {
        const membersData = {
            name: 'Bash Abdul',
            email: 'bash@mail.com',
            membershipType: 'basic'
        }
        const member = await request(app).post('/members').send(membersData)

        const id = member.body.data.id

        const response = await request(app).get(`/members/${id}`)

        expect(response.status).toBe(200)
        expect(response.body.message).toBe(`Member fetched successfully`)
        expect(response.body.success).toBe(true)
        expect(response.body.data.email).toBe('bash@mail.com')
    })

    test('return a 404 if user cannot be found', async () => {
        const response = await request(app).get('/members/999')

        expect(response.status).toBe(404)
        expect(response.body.error.message).toBe('no member found')
    })
})

// describe('DELETE /members/:id', () => {
//     test('delete a member by id', async () => {
//         const membersData = {
//             name: 'Bash Abdul',
//             email: 'bash@mail.com',
//             membershipType: 'basic'
//         }
//         const member = await request(app).post('/members').send(membersData)

//         const id = member.body.data.id

//         const response = await request(app).delete(`/members/${id}`)

//         expect(response.status).toBe(204)
//     })

//     test('return a 404 error if member cannot be found', async () => {
//         const response = await request(app).delete('/members/999')

//         expect(response.status).toBe(404)
//         expect(response.body.error.message).toBe('no member found')
//     })
// })

describe('PATCH /members/:id', () => {
    test('update a members details by id', async () => {
        const membersData = {
            name: 'Bash Abdul',
            email: 'bash@mail.com',
            membershipType: 'basic'
        }
        const member = await request(app).post('/members').send(membersData)

        const id = member.body.data.id

        const updateMemberData = {
            name: 'Bash Abdul T',
            email: 'bash@mail.com',
            membershipType: 'premium'
        }

        const update = await request(app).patch(`/members/${id}`).send(updateMemberData)

        expect(update.status).toBe(200)
        expect(update.body.message).toBe(`Member with id ${id} updated successfully`)
        expect(update.body.data.email).toBe('bash@mail.com')
        expect(update.body.data.membershipType).toBe('premium')
    })

    test('return a 404 error if member cannot be found', async () =>{
        const membersData = {
            name: 'Bash Abdul',
            email: 'bash@mail.com',
            membershipType: 'basic'
        }
        const response = await request(app).patch('/members/999').send(membersData)

        expect(response.status).toBe(404)
        expect(response.body.error.message).toBe('no member found')
    } )
})

describe('POST /members/:id/borrow', () => {
    test('member successfully borrows a book', async () => {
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

       const member =  await request(app).post('/members').send(memberData)

       const book = await request(app).post('/books').send(bookData)

        const memberId = member.body.data.id
        const bookId = book.body.data.id

        const response = await request(app).post(`/members/${memberId}/borrow`).send({bookId: bookId})

        const bookAfter = await request(app).get(`/books/${bookId}`)

        const memberAfter = await request(app).get(`/members/${memberId}`)

        expect(response.status).toBe(200)
        expect(response.body.success).toBe(true)
        expect(response.body.message).toBe(`Book with id ${bookId} borrowed successfully`)
        expect(bookAfter.body.data.availableCopies).toBe(bookAfter.body.data.totalCopies - 1)
        expect(memberAfter.body.data.borrowedBooks[0].bookId).toBe(bookId)
    })

    test('return 404 if member not found', async () => {
        const bookData = {
            title: 'Clean Code',
            author: 'Robert Martin',
            isbn: '978-0132350884',
            totalCopies: 2
        }

        const book = await request(app).post('/books').send(bookData)
   
        const response = await request(app).post('/members/999/borrow').send({bookId: book.body.data.id})

        expect(response.status).toBe(404)
        expect(response.body.error.message).toBe('member not found')
    })

    test('return 409 if no copies available', async () => {
        const memberData = {
            name: 'Bash Abdul',
            email: 'bash@mail.com',
            membershipType: 'basic'
        }

        const memberData2 = {
            name: 'John Abdul',
            email: 'john@mail.com',
            membershipType: 'basic'
        }

        const bookData = {
            title: 'Clean Code',
            author: 'Robert Martin',
            isbn: '978-0132350884',
            totalCopies: 1
        }

       const member = await request(app).post('/members').send(memberData)

       const member2 = await request(app).post('/members').send(memberData2)

       const book = await request(app).post('/books').send(bookData)

       await request(app).post(`/members/${member.body.data.id}/borrow`).send({bookId: book.body.data.id})

       const response = await request(app).post(`/members/${member2.body.data.id}/borrow`).send({bookId: book.body.data.id})

       expect(response.status).toBe(409)
       expect(response.body.error.message).toBe('no copies available')

    })

    test('return 404 if book not found', async () => {
        const memberData = {
            name: 'Bash Abdul',
            email: 'bash@mail.com',
            membershipType: 'basic'
        }

        const member = await request(app).post('/members').send(memberData)

        const response = await request(app).post(`/members/${member.body.data.id}/borrow`).send({
            bookId: 999
        })

        expect(response.status).toBe(404)
        expect(response.body.error.message).toBe('book not found')
    })

    test('return 409 if books already borrowed',async () => {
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

       await request(app).post(`/members/${member.body.data.id}/borrow`).send({bookId: book.body.data.id})

       const response = await request(app).post(`/members/${member.body.data.id}/borrow`).send({bookId: book.body.data.id})

       expect(response.status).toBe(409)
       expect(response.body.error.message).toBe('already borrowed this book')
    })

    test('return 409 if borrow limit reached', async () => {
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

       const book1 = await request(app).post('/books').send(bookData)

       const book2 = await request(app).post('/books').send({title:"The Pragmatic Programmer",author:"David Thomas",isbn:"978-0135957059",totalCopies:2})

       const book3 = await request(app).post('/books').send({title:"You Don t Know JS",author:"Kyle Simpson",isbn:"978-1491924464",totalCopies:2})

       const book4 = await request(app).post('/books').send({title:"Eloquent JavaScript",author:"Marijn Haverbeke",isbn:"978-1593279509",totalCopies:2})

       await request(app).post(`/members/${member.body.data.id}/borrow`).send({bookId: book1.body.data.id})
       await request(app).post(`/members/${member.body.data.id}/borrow`).send({bookId: book2.body.data.id})
       await request(app).post(`/members/${member.body.data.id}/borrow`).send({bookId: book3.body.data.id})
       const response = await request(app).post(`/members/${member.body.data.id}/borrow`).send({bookId: book4.body.data.id})

       expect(response.status).toBe(409)
       expect(response.body.error.message).toBe('borrow limit reached')

       
    })
})

describe('POST /members/:id/return', () => {
    test('member successfully return a book', async () => {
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

       const member =  await request(app).post('/members').send(memberData)

       const book = await request(app).post('/books').send(bookData)

        const memberId = member.body.data.id
        const bookId = book.body.data.id

        await request(app).post(`/members/${memberId}/borrow`).send({bookId: bookId})

        const bookAfter = await request(app).get(`/books/${bookId}`)

        expect(bookAfter.body.data.availableCopies).toBe(bookAfter.body.data.totalCopies - 1)

        const response = await request(app).post(`/members/${memberId}/return`).send({bookId: bookId})

        const bookAfterReturn = await request(app).get(`/books/${bookId}`)

        expect(response.status).toBe(200)
        expect(response.body.message).toBe(`Book with id ${bookId} returned successfully`)
        expect(bookAfterReturn.body.data.availableCopies).toBe(bookData.totalCopies)
    })

    test('return 404 if member not found', async () => {
        const bookData = {
            title: 'Clean Code',
            author: 'Robert Martin',
            isbn: '978-0132350884',
            totalCopies: 2
        }

        const book = await request(app).post('/books').send(bookData)
   
        const response = await request(app).post('/members/999/borrow').send({bookId: book.body.data.id})

        expect(response.status).toBe(404)
        expect(response.body.error.message).toBe('member not found')
    })

    test('return 404 if book not found', async () => {
        const memberData = {
            name: 'Bash Abdul',
            email: 'bash@mail.com',
            membershipType: 'basic'
        }

        const member = await request(app).post('/members').send(memberData)

        const response = await request(app).post(`/members/${member.body.data.id}/borrow`).send({
            bookId: 999
        })

        expect(response.status).toBe(404)
        expect(response.body.error.message).toBe('book not found')
    })
    
    test('return a 409 when a member tries to return a book they didnt borrow', async () => {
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

       const member =  await request(app).post('/members').send(memberData)

       const book = await request(app).post('/books').send(bookData)

        const memberId = member.body.data.id
        const bookId = book.body.data.id

        const response = await request(app).post(`/members/${memberId}/return`).send({bookId: bookId})

        expect(response.status).toBe(409)
        expect(response.body.error.message).toBe(`you have not borrowed this book`)
    })
})