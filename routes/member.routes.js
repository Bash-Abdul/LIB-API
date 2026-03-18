import { Router } from 'express'
// import * as memberController from '../controller/member.controller.js'
import validate from '../middleware/validate.js'
import { createMemberSchema, updateMemberSchema } from '../validator/member.validator.js'

export function createMemberRouter(memberController) {
    const router = Router()

    router.post('/', validate(createMemberSchema), memberController.createMember)

    router.post('/:id/borrow', memberController.borrowBook)
    router.post('/:id/return', memberController.returnBook)


    router.get('/:id', memberController.getMember)
    router.patch('/:id', validate(updateMemberSchema), memberController.updateMember)
    router.delete(':id', memberController.deleteMember)



    return router
}

