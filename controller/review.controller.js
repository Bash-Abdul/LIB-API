import asyncHandler from "../utils/asyncHandler.js";


export function createReviewController(reviewService){
    return {
        createReview: asyncHandler(async (req, res) => {
            const reviewData = req.body
            
            // const  { title,
            //     author,
            //     isbn,
            //     totalCopies,
            //     availableCopies} = bookData
        
            const review = await reviewService.createReview(reviewData)
        
            res.status(201).json({
                success: true,
                message: 'Review created successfully',
                data: review
            })
        }),

        getReviewBook: asyncHandler(async (req, res) => {
            const {bookId} = req.params
            
            // const  { title,
            //     author,
            //     isbn,
            //     totalCopies,
            //     availableCopies} = bookData
        
            const review = await reviewService.getReviewBook(bookId)
        
            res.status(200).json({
                success: true,
                message: 'Review for book fetched successfully',
                data: review
            })
        }),

        getReviewMember: asyncHandler(async (req, res) => {
            const { memberId } = req.params
            
            // const  { title,
            //     author,
            //     isbn,
            //     totalCopies,
            //     availableCopies} = bookData
        
            const review = await reviewService.getReviewMember(memberId)
        
            res.status(200).json({
                success: true,
                message: 'Review for member fetched successfully',
                data: review
            })
        }),

        deleteReview: asyncHandler(async (req, res) => {
            const { id } = req.params
            
            // const  { title,
            //     author,
            //     isbn,
            //     totalCopies,
            //     availableCopies} = bookData
        
            await reviewService.deleteReview(Number(id))
        
            res.status(204).send()
        }),
    }
}