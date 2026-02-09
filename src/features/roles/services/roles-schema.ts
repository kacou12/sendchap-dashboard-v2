import { z } from 'zod'

export const adminRoleSchema = z.object({
  name: z
    .string({ error: 'Le nom du rôle est requis' })
    .min(1, { message: 'Le nom du rôle ne peut pas être vide' })
    .trim(),
})
