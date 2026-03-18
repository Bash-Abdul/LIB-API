import AppError from "../utils/AppError.js";


export function createReviewService(memberRepo, bookRepo, reviewRepo){
    return {
        createReview(data){
            const memberExist = memberRepo.getMember(data.memberId)
            if (!memberExist) throw new AppError('member not found', 404) 
        
            const bookExist = bookRepo.getBookById(data.bookId)
            if (!bookExist) throw new AppError('book not found', 404)

            if (!memberExist.borrowedHistory.some(b => b.bookId === data.bookId)) throw new AppError('never borrowed this book', 404)

            const alreadyReviewed = reviewRepo.getReviewByMemberandBookId(data.memberId, data.bookId)
            if (alreadyReviewed) throw new AppError('member already reviewed this book', 409)

            const review = reviewRepo.createReview(data)

            return review

        },

        getReviewBook(bookId){
            const review = reviewRepo.getReviewByBookId(bookId)

            return review
        },

        getReviewMember(memberId){
            const review = reviewRepo.getReviewByMemberId(memberId)

            return review
        },
        deleteReview(reviewId){
            const reviewExist = reviewRepo.getReviewById(reviewId)
            if (!reviewExist) throw new AppError('review not found', 404)

            reviewRepo.deleteReview(reviewId)

            return reviewExist

        }
    }
}