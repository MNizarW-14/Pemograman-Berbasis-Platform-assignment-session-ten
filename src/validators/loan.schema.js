import { z } from 'zod';

export const createLoanSchema = z.object({
  bookId: z.number().int().positive(),
  memberId: z.number().int().positive(),
  returnedAt: z.string().datetime().nullable().optional(),
});

export const updateLoanSchema = z.object({
  bookId: z.number().int().positive().optional(),
  memberId: z.number().int().positive().optional(),
  returnedAt: z.string().datetime().nullable().optional(),
});