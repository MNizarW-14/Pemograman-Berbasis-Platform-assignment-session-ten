import { prisma } from '../lib/prisma.js';
import { HttpError } from '../utils/HttpError.js';

export const listLoans = async ({ page = 1, size = 20 }) => {
  const [data, total] = await prisma.$transaction([
    prisma.loan.findMany({
      include: {
        book: true,
        member: { select: { id: true, name: true, email: true } },
      },
      orderBy: { id: 'desc' },
      skip: (page - 1) * size,
      take: size,
    }),
    prisma.loan.count(),
  ]);

  return { data, meta: { page, size, total } };
};

export const getLoan = async (id) => {
  const loan = await prisma.loan.findUnique({
    where: { id },
    include: {
      book: true,
      member: { select: { id: true, name: true, email: true } },
    },
  });
  if (!loan) throw new HttpError(404, 'Loan not found');
  return loan;
};

export const createLoan = (data) =>
  prisma.loan.create({
    data: {
      bookId: data.bookId,
      memberId: data.memberId,
      returnedAt: data.returnedAt ? new Date(data.returnedAt) : null,
    },
  });

export const updateLoan = (id, data) =>
  prisma.loan.update({
    where: { id },
    data: {
      ...(data.bookId !== undefined ? { bookId: data.bookId } : {}),
      ...(data.memberId !== undefined ? { memberId: data.memberId } : {}),
      ...(data.returnedAt !== undefined
        ? { returnedAt: data.returnedAt ? new Date(data.returnedAt) : null }
        : {}),
    },
  });