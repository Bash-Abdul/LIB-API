import z from "zod";

export const createBookSchema = z.object({
    title: z.string().min(1, 'title is required'),
    author: z.string().min(1, 'author is required'),
    isbn: z.string().min(1, 'isbn is required'),
    totalCopies: z.number().int().min(1, 'must have at least one copy')
})

export const updateBookSchema = z.object({
    title: z.string().min(1).optional(),
    author: z.string().min(1).optional(),
    isbn: z.string().min(1).optional(),
    totalCopies: z.number().int().min(1).optional()
  })

// export const bookParamsSchema = z.object({
//     id: z.int('must be a number')
// })