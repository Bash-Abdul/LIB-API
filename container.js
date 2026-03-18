import * as bookRepo from './repo/books.repo.js'
import * as memberRepo from './repo/members.repo.js'
import * as reviewRepo from './repo/reviews.repo.js'

import { createMemberService } from './services/member.service.js'
import { createBookService } from './services/book.service.js'
import {createReviewService} from './services/review.service.js'

import { createMemberController } from './controller/member.controller.js'
import { createBookController } from './controller/book.controller.js'
import {createReviewController} from './controller/review.controller.js'

import { createMemberRouter } from './routes/member.routes.js'
import { createBookRouter } from './routes/books.routes.js'
import { createReviewRouter } from './routes/review.routes.js'

const memberService = createMemberService(memberRepo, bookRepo)
const bookService = createBookService(bookRepo)
const reviewService = createReviewService(memberRepo, bookRepo, reviewRepo)

const memberController = createMemberController(memberService)
const bookController = createBookController(bookService)
const reviewController = createReviewController(reviewService)

export const memberRouter = createMemberRouter(memberController)
export const bookRouter = createBookRouter(bookController)
export const reviewRouter = createReviewRouter(reviewController)