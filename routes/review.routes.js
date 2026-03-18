import { Router } from 'express'
// import * as memberController from '../controller/member.controller.js'
import validate from '../middleware/validate.js'
import { createReviewSchema } from '../validator/review.validator.js'

export function createReviewRouter(reviewController) {
    const router = Router()

    router.post('/', validate(createReviewSchema),reviewController.createReview)
    router.get('/book/:bookId', reviewController.getReviewBook)
    router.get('/member/:memberId', reviewController.getReviewMember)
    router.delete('/:id', reviewController.deleteReview)



    return router
}

