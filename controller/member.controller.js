// import * as memberService from '../services/member.service.js'
import asyncHandler from '../utils/asyncHandler.js'


export function createMemberController(memberService){
    return {
        getAllMembers: asyncHandler(async (req, res) => {
            const member = await memberService.getAllMembers()
        
            res.status(200).json({
                success: true,
                data : member
            })
        }),

        createMember: asyncHandler(async (req, res) => {
            const memberData = req.body
            
            // const  { title,
            //     author,
            //     isbn,
            //     totalCopies,
            //     availableCopies} = bookData
        
            const user = await memberService.createMember(memberData)
        
            res.status(201).json({
                success: true,
                data: user
            })
        }),

        getMember: asyncHandler(async (req, res) => {
            const {id} = req.params
        
            const book = await memberService.getMember(Number(id))
        
            res.status(200).json({
                success: true,
                message: 'Member fetched successfully',
                data: book
            })
        }),

        deleteMember: asyncHandler(async (req, res) => {
            const {id} = req.params
        
            await memberService.deleteMember(Number(id))
        
            res.status(204).send()
        }),

        updateMember: asyncHandler(async (req, res) => {
            const {id} = req.params
            const updates = req.body
        
            const book = await memberService.updateMember(Number(id), updates)
        
            res.status(200).json({
                success: true,
                message: `Member with id ${id} updated successfully`,
                data: book
            })
        }),

        borrowBook: asyncHandler(async (req, res) => {
            const id = Number(req.params.id)
            const bookId = req.body.bookId
        
            const borrow = await memberService.borrowBook(id, bookId)
        
            res.status(200).json({
                success: true,
                message: `Book with id ${id} borrowed successfully`,
                data: borrow
            })
        }),

        returnBook: asyncHandler(async (req, res)=> {
            const id = Number(req.params.id)
            const bookId = req.body.bookId
        
            const borrow = await memberService.returnBook(id, bookId)
        
            res.status(200).json({
                success: true,
                message: `Book with id ${id} returned successfully`,
                data: borrow
            })  
        })
        
    }
}

// const getAllMembers = asyncHandler(async (req, res) => {
//     const member = await memberService.getAllMembers()

//     res.status(200).json({
//         success: true,
//         data : member
//     })
// })

// const createMember = asyncHandler(async (req, res) => {
//     const memberData = req.body
    
//     // const  { title,
//     //     author,
//     //     isbn,
//     //     totalCopies,
//     //     availableCopies} = bookData

//     const user = await memberService.createMember(memberData)

//     res.status(201).json({
//         success: true,
//         data: user
//     })
// })

// const getMember = asyncHandler(async (req, res) => {
//     const {id} = req.params

//     const book = await memberService.getMember(Number(id))

//     res.status(200).json({
//         success: true,
//         message: 'Member fetched successfully',
//         data: book
//     })
// })

// const deleteMember = asyncHandler(async (req, res) => {
//     const {id} = req.params

//     await memberService.deleteMember(Number(id))

//     res.status(204).send()
// })

// const updateMember = asyncHandler(async (req, res) => {
//     const {id} = req.params
//     const updates = req.body

//     const book = await memberService.updateMember(Number(id), updates)

//     res.status(200).json({
//         success: true,
//         message: `Member with id ${id} updated successfully`,
//         data: book
//     })
// })

// const borrowBook = asyncHandler(async (req, res) => {
//     const id = Number(req.params.id)
//     const bookId = req.body.bookId

//     const borrow = await memberService.borrowBook(id, bookId)

//     res.status(200).json({
//         success: true,
//         message: `Book with id ${id} borrowed successfully`,
//         data: borrow
//     })
// })

// const returnBook = asyncHandler(async (req, res)=> {
//     const id = Number(req.params.id)
//     const bookId = req.body.bookId

//     const borrow = await memberService.returnBook(id, bookId)

//     res.status(200).json({
//         success: true,
//         message: `Book with id ${id} returned successfully`,
//         data: borrow
//     })  
// })

// export {getAllMembers, createMember, getMember, deleteMember, updateMember, borrowBook, returnBook}