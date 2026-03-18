import { describe, beforeEach, test, expect } from "@jest/globals";
import { createMemberService } from "../services/member.service";
// import { resetMembers } from "../repo/members.repo";
// import { getMember, createMember, deleteMember, updateMember } from "../services/member.service";


let service

beforeEach(() => {
    const members = []
    const books = [{
        id: 1,
        title: 'Clean Code',
        author: 'Robert Martin',
        isbn: '978-0132350884',
        totalCopies: 1,
        availableCopies: 1
    },
    {
        id: 2,
        title: 'Clean Code',
        author: 'Bash Abdul',
        isbn: '978-0132350885',
        totalCopies: 1,
        availableCopies: 1
    },
    {
        id: 3,
        title: 'Clean Code',
        author: 'John Doe',
        isbn: '978-0132350886',
        totalCopies: 1,
        availableCopies: 1
    },
    {
        id: 4,
        title: 'Clean Code',
        author: 'John Doe',
        isbn: '978-0132350887',
        totalCopies: 1,
        availableCopies: 1
    }
]
    let nextId = 1

    const fakeBookRepo = {
        getBookById(id) {
            return books.find(b => Number(b.id) === id)
        },

        createBooks(data){
            const book = {
                id: books.length + 1,
                ...data,
                availableCopies: data.availableCopies ?? data.totalCopies
            }
        
            books.push(book)
        
            return book
        }
    }

    const fakeRepo = {
        getAllMembers() {
            return [...members]
        },
        createMember(data) {
            const member = {
                id: nextId++,
                ...data,
                borrowedBooks: [],
                borrowedHistory: []
            }

            members.push(member)

            return member
        },
        getMember(id) {
            return members.find(m => Number(m.id) === id)
        },
        getMemberEmail(email) {
            return members.find(m => m.email === email)
        },
        deleteMember(id) {
            const memberIndex = members.findIndex(m => m.id === id)
            if (memberIndex === -1) return null

            members.splice(memberIndex, 1)
            return true
        },
        updateMember(id, updates) {
            const memberIndex = members.findIndex(m => m.id === id);

            if (memberIndex === -1) return null

            members[memberIndex] = {
                ...members[memberIndex],
                ...updates
            }

            return members[memberIndex]
        }
    }

    service = createMemberService(fakeRepo, fakeBookRepo)
})



// beforeEach(() => {
//     resetMembers()
// })

describe('createMember', () => {
    test('creates a member with valid data', () => {

        // Arrange
        const memberData = {
            name: "Bash Abdul",
            email: "bash@mail.com",
            membershipType: "basic"
        }

        // Act
        const member = service.createMember(memberData)

        // Assert
        expect(member.id).toBe(1)
        expect(member.name).toBe('Bash Abdul')
        expect(member.email).toBe('bash@mail.com')
        expect(member.membershipType).toBe('basic')
    })

    test('throw 409 when email already exists', () => {
        // Arrange: create a member first
        const memberData = {
            name: "Bash Abdul",
            email: "bash@mail.com",
            membershipType: "basic"
        }

        service.createMember(memberData);

        // Act and Assert: creating the same email should throw
        expect(() => service.createMember(memberData)).toThrow('a member with this email already exists')
    })
})


// GET MEMBERS BY ID TEST
describe('getMember', () => {
    test('return a member by id', () => {
        const member = service.createMember({
            name: "John Doe",
            email: "john@mail.com",
            membershipType: "premium"
        })

        const found = service.getMember(member.id)

        expect(found.email).toBe('john@mail.com')
    })

    test('throws 404 when member does not exist', () => {
        expect(() => service.getMember(999)).toThrow('no member found')
    })
})


describe('deleteMember', () => {

    test('delete member', () => {

        // since array is empty we create member first
        const member = service.createMember({
            name: "John Doe",
            email: "john@mail.com",
            membershipType: "premium"
        })

        // then get member by id
        const found = service.getMember(member.id)

        // then delete
        service.deleteMember(found.id)

        // not sure what to expect here so i just set array to be empty?
        // after deleting, fetching should throw 404
        expect(() => service.getMember(member.id)).toThrow('no member found')
    })

    test('throws 404 when member does not exist or cannot be found', () => {
        expect(() => service.deleteMember(999)).toThrow('no member found')
    })
})


// UPDATE MEMBER
describe('updateMember', () => {

    test('update a member', () => {
        const memberCreate = service.createMember({
            name: "John Doe",
            email: "john@mail.com",
            membershipType: "premium"
        })
        const memberUpdate =
        {
            name: "John Doe Sanders",
            email: "johnNew@mail.com",
            membershipType: "premium"

        }

        const found = service.getMember(memberCreate.id)

        const update = service.updateMember(found.id, memberUpdate)

        expect(update.email).toBe(memberUpdate.email)
        expect(update.name).toBe(memberUpdate.name)
    })

    test('throws 404 when member does not exist or cannot be found', () => {
        expect(() => service.updateMember(999, {
            name: "John Doe Sanders",
            email: "johnNew@mail.com",
            membershipType: "premium"

        })).toThrow('no member found')
    })
})

describe('borrow book', () => {
    test('member succesfully borrows a book', () => {
        const memberCreate = service.createMember({
            name: "John Doe",
            email: "john@mail.com",
            membershipType: "premium"
        })

        const result = service.borrowBook(memberCreate.id, 1)

        expect(result.borrowedBooks[0].bookId).toBe(1)
        expect(result.borrowedBooks[0].bookTitle).toBe('Clean Code')
        expect(result.borrowedHistory[0].bookId).toBe(1)
    })

    test('throws 404 when member not found', () => {
        expect(() => service.borrowBook(999, 1)).toThrow('member not found')
    })

    test('throws 404 when book not found', () => {
        const member = service.createMember({
            name: "John Doe",
            email: "john@mail.com",
            membershipType: "basic"
        })

        expect(() => service.borrowBook(member.id, 999)).toThrow('book not found')
    })

    test('throw 409 if no book copies availble', () => {
        const member = service.createMember({
            name: "John Doe",
            email: "john@mail.com",
            membershipType: "basic"
        })

        const member2 = service.createMember({
            name: "Bash Abdul",
            email: "bash@mail.com",
            membershipType: "basic"
        })

        service.borrowBook(member.id, 1)

        expect(() => service.borrowBook(member2.id, 1)).toThrow('no copies available')
    })

    test('throw 409 if user already borrowed book', () => {
        const member = service.createMember({
            name: "John Doe",
            email: "john@mail.com",
            membershipType: "basic"
        })

        service.borrowBook(member.id, 1)

        expect(() => service.borrowBook(member.id, 1)).toThrow('already borrowed this book')
    })

    test('return 409 if borrow limit reached', () => {
        const member = service.createMember({
            name: "John Doe",
            email: "john@mail.com",
            membershipType: "basic"
        })

        service.borrowBook(member.id, 1)
        service.borrowBook(member.id, 2)
        service.borrowBook(member.id, 3)


        expect(() => service.borrowBook(member.id, 4)).toThrow('borrow limit reached')
    })

})

describe('return book', () => {
    test('member successfully returns book', () => {
        const memberCreate = service.createMember({
            name: "John Doe",
            email: "john@mail.com",
            membershipType: "premium"
        })

        service.borrowBook(memberCreate.id, 1)

        service.returnBook(memberCreate.id, 1)

        const memberData = service.getMember(memberCreate.id)
        expect(memberData.borrowedBooks.length).toBe(0)

        // expect(result.borrowedBooks[0].bookId).toBe(1)
        // expect(result.borrowedBooks[0].bookTitle).toBe('Clean Code')
        // expect(result.borrowedHistory[0].bookId).toBe(1)
    })

    test('return 404 if member cannot be found', () => {
        expect(() => service.returnBook(999, 1)).toThrow('member not found')
    })

    test('return 404 if book cannot be found', () => {
        const member = service.createMember({
            name: "John Doe",
            email: "john@mail.com",
            membershipType: "basic"
        })

        expect(() => service.returnBook(member.id, 999)).toThrow('book not found')
    })

    test('return 409 if book wasnt borrowed', () => {
        const member = service.createMember({
            name: "John Doe",
            email: "john@mail.com",
            membershipType: "basic"
        })

        expect(() => service.returnBook(member.id, 1)).toThrow('you have not borrowed this book')
    })
})