import z from "zod"

export const createMemberSchema = z.object({
    name: z.string().min(1, 'name is required'),
    email: z.string().email('must be a valid email').toLowerCase().trim(),
    membershipType: z.enum(['basic', 'premium'], 'must be basic or premium')
  })

  export const updateMemberSchema = z.object({
    name: z.string().min(1, 'name is required').optional(),
    email: z.string().email('must be a valid email').optional(),
    membershipType: z.enum(['basic', 'premium'], 'must be basic or premium').optional()
  })

  