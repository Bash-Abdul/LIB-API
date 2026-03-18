import { describe, test, expect, beforeEach } from "@jest/globals";
import { createReviewService } from '../services/review.service.js'

let service
beforeEach(() => {
    let reviews = []
    let members = [{
        id: 1,
        name: 'Bash Abdul',
        email: 'bash@mail.com',
        membershipType: 'basic',
        borrowedBooks: [],
        borrowedHistory: [{ bookId: 1, bookTitle: 'Clean Code' }]
    }]
    let books = [{
        id: 1,
        title: 'Clean Code',
        author: 'Robert Martin',
        isbn: '978-0132350884',
        totalCopies: 2,
        availableCopies: 2
    },
    {
        id: 2,
        title: 'Clean Code',
        author: 'Robert Martin',
        isbn: '978-0132350885',
        totalCopies: 2,
        availableCopies: 2
    },
]
    let nextId = 1

    const fakeMemberRepo = {
        getAllMembers(){
            return [...members]
        },
        createMember(data){
            const member = {
                id: members.length + 1,
                ...data,
                borrowedBooks: [],
                borrowedHistory: []
            }
        
            members.push(member)
        
            return member
        },
        getMember(id){
            return members.find(m => Number(m.id) === id)
        },
        getMemberEmail(email){
            return members.find(m => m.email === email)
        },
        deleteMember(id){
            const memberIndex = members.findIndex(m => m.id === id)
            if (memberIndex === -1) return null
        
            members.splice(memberIndex, 1)
            return true
        },
        updateMember(id, updates){
            const memberIndex = members.findIndex(m => m.id === id);
        
            if (memberIndex === -1) return null
        
            members[memberIndex] = {
                ...members[memberIndex],
                ...updates
            }
        
            return members[memberIndex]
        }
    }

    const fakeBookRepo = {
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


    const fakeRepo = {
        createReview(data){
            const review = {
                id: nextId++,
                ...data,
                createdAt: new Date().toISOString()
            }
        
            reviews.push(review)
        
            return review
        },

        getReviewByMemberandBookId(memberId, bookId){
            return reviews.find(review => review.memberId === memberId && review.bookId === bookId)
        },

        getReviewByBookId(bookId){
            return reviews.filter(review => review.bookId === bookId)
        },

        getReviewByMemberId(memberId){
            return reviews.filter(review => review.memberId === memberId)
        },

        getReviewById(reviewId){
            return reviews.find(r => r.id === reviewId)
        },

        deleteReview(reviewId){
            const reviewIndex = reviews.findIndex(r => r.id === reviewId)
            if (reviewIndex === -1) return null
        
            reviews.splice(reviewIndex, 1)
            return true
        }
    }

    service = createReviewService(fakeMemberRepo, fakeBookRepo, fakeRepo)
})

describe('create review', () => {
    test('creates a review with valid data', () => {
        const reviewData = {
            bookId: 1,
            memberId: 1,
            rating: 4,
            comment: "Great Read",
        }

        const review = service.createReview(reviewData);

        expect(review.id).toBe(1)
        expect(review.bookId).toBe(1)
        expect(review.comment).toBe('Great Read')
        expect(review.memberId).toBe(1)
    })

    test('throw a 404 when member doesnt exist', () => {
        expect(() => service.createReview({
            memberId: 999,
            bookId: 1,
            rating: 4,
            comment: 'Great Read'
        })).toThrow('member not found')
    })

    test('throw a 404 when book doesnt exist', ()=> {
        expect(() => service.createReview({
            memberId: 1,
            bookId: 999,
            rating: 4,
            comment: 'Great Read'
        })).toThrow('book not found')
    })

    test('throw a 409 if book cannot be found in members book history', () => {

        expect(() => service.createReview({
            memberId: 1,
            bookId: 2,    
            rating: 4,
            comment: 'Great Read'
        })).toThrow('never borrowed this book')
    })

    test('throws 409 if member already reviewed book', () => {
        service.createReview({ memberId: 1, bookId: 1, rating: 4, comment: 'Great Read' })
        
        expect(() => service.createReview({
            memberId: 1,
            bookId: 1,
            rating: 4,
            comment: 'Great Read'
        })).toThrow('member already reviewed this book')
    })
})

describe('delete review', () => {
    test('delete review', () => {
        const reviewData = {
            bookId: 1,
            memberId: 1,
            rating: 4,
            comment: "Great Read",
        }
    
        const review = service.createReview(reviewData);
    
        service.deleteReview(review.id)
    
        expect(() => service.deleteReview(review.id)).toThrow('review not found')
    })

    test('return 404 if review cannot be found', () => {
        expect(() => service.deleteReview(999)).toThrow('review not found')
    })
})