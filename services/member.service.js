import AppError from "../utils/AppError.js";
// import * as repo from '../repo/members.repo.js'
// import * as bookRepo from '../repo/books.repo.js'


// export function getAllMembers(){
//     const members = repo.getAllMembers()

//     return members
// }

// export function getMember(id){
//     const member = repo.getMember(id)

//     if (!member) throw new AppError('no member found', 404)

//     return member
//     }

//     export function createMember(data){

//         const emailExist = repo.getMemberEmail(data.email)
//         if (emailExist) throw new AppError('a member with this email already exists', 409)

//         const member = repo.createMember(data)

//         return member

//     }

//     export function deleteMember(id){
//         const member = repo.getMember(id)

//         if (!member) throw new AppError('no member found', 404)

//         repo.deleteMember(id)

//         return member
//     }

//     export function updateMember(id, update){
//         const member = repo.updateMember(id, update)

//         if (!member) throw new AppError('no member found', 404)

//         return member


//     }


//     export function borrowBook(id, bookId){
//         const memberExist = repo.getMember(id)
//         if (!memberExist) throw new AppError('member not found', 404) 

//         const bookExist = bookRepo.getBookById(bookId)
//         if (!bookExist) throw new AppError('book not found', 404)

//         const availableCheck = bookExist.availableCopies > 0;

//         if (!availableCheck) throw new AppError('no copies available', 409)

//         if (memberExist.borrowedBooks.some(b => b.bookId === bookId)) throw new AppError('already borrowed this book', 409)

//         const borrowLimit = memberExist.membershipType === 'premium' ? 10 : 3

//         if (memberExist.borrowedBooks.length >= borrowLimit) {
//             throw new AppError('borrow limit reached', 409)
//         }

//         bookExist.availableCopies = bookExist.availableCopies - 1
//         memberExist.borrowedBooks.push({
//             bookId: bookId,
//             bookTitle: bookExist.title
//         })

//         return memberExist
//     }

//     export function returnBook(id, bookId){
//         const member = repo.getMember(id)
//         if (!member) throw new AppError('member not found', 404) 

//         const bookExist = bookRepo.getBookById(bookId)
//         if (!bookExist) throw new AppError('book not found', 404)

//         if (!member.borrowedBooks.some(b => b.bookId === bookId)){
//             throw new AppError('you have not borrowed this book', 409)
//         }

//         bookExist.availableCopies += 1
//         member.borrowedBooks = member.borrowedBooks.filter(b => b.bookId !== bookId)

//         return member
//     }

export function createMemberService(repo, bookRepo){
    return {
       getAllMembers(){
            const members = repo.getAllMembers()
        
            return members
        },
        
        getMember(id){
            const member = repo.getMember(id)
        
            if (!member) throw new AppError('no member found', 404)
        
            return member
        },
        
        createMember(data){
        
            const emailExist = repo.getMemberEmail(data.email)
            if (emailExist) throw new AppError('a member with this email already exists', 409)
        
            const member = repo.createMember(data)
        
            return member
        
        },
        
        deleteMember(id){
            const member = repo.getMember(id)
        
            if (!member) throw new AppError('no member found', 404)
        
            repo.deleteMember(id)
        
            return member
        },
        
        updateMember(id, update){
            const member = repo.updateMember(id, update)
        
            if (!member) throw new AppError('no member found', 404)
        
            return member
        
        
        },
        
        
        borrowBook(id, bookId){
            const memberExist = repo.getMember(id)
            if (!memberExist) throw new AppError('member not found', 404) 
        
            const bookExist = bookRepo.getBookById(bookId)
            if (!bookExist) throw new AppError('book not found', 404)

            if (memberExist.borrowedBooks.some(b => b.bookId === bookId)) throw new AppError('already borrowed this book', 409)
        
            const availableCheck = bookExist.availableCopies > 0;
        
            if (!availableCheck) throw new AppError('no copies available', 409)
        
        
            const borrowLimit = memberExist.membershipType === 'premium' ? 10 : 3
        
            if (memberExist.borrowedBooks.length >= borrowLimit) {
                throw new AppError('borrow limit reached', 409)
              }
        
              bookExist.availableCopies = bookExist.availableCopies - 1
              memberExist.borrowedBooks.push({
                bookId: bookId,
                bookTitle: bookExist.title
              })
              memberExist.borrowedHistory.push({
                bookId: bookId,
                bookTitle: bookExist.title
              })
        
              return memberExist
        },
        
        returnBook(id, bookId){
            const member = repo.getMember(id)
            if (!member) throw new AppError('member not found', 404) 
        
            const bookExist = bookRepo.getBookById(bookId)
            if (!bookExist) throw new AppError('book not found', 404)
        
            if (!member.borrowedBooks.some(b => b.bookId === bookId)){
                throw new AppError('you have not borrowed this book', 409)
            }
        
            bookExist.availableCopies += 1
            member.borrowedBooks = member.borrowedBooks.filter(b => b.bookId !== bookId)
        
            return member
        }
    }
}