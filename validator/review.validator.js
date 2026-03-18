import z from "zod";

export const createReviewSchema = z.object({
    memberId: z.number().min(1, 'memberId must be a number '),
    bookId: z.number().min(1, 'bookId must be a number'),
    rating: z.number().min(1).max(5, 'rating must be between 1 to 5'),
    comment: z.string().min(10, 'comment is required').trim()
})