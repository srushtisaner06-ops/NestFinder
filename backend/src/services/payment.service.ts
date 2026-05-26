import { CreatePaymentInput, PaymentStatus } from '@nestfinder/shared';
import { prisma } from '../config/database';
import { env } from '../config/env';
import { AppError } from '../middleware/errorHandler';

export class PaymentService {
  async create(userId: string, input: CreatePaymentInput) {
    const payment = await prisma.payment.create({
      data: {
        userId,
        propertyId: input.propertyId,
        bookingId: input.bookingId,
        amount: input.amount,
        type: input.type,
        status: 'Pending',
        metadata: { sandbox: env.paymentSandbox },
      },
    });

    const checkoutUrl = `${env.frontendUrl}/payments/checkout?paymentId=${payment.id}`;

    return {
      payment: {
        id: payment.id,
        userId: payment.userId,
        propertyId: payment.propertyId,
        bookingId: payment.bookingId,
        amount: payment.amount,
        currency: payment.currency,
        type: payment.type,
        status: payment.status as PaymentStatus,
        transactionId: payment.transactionId,
        metadata: payment.metadata as Record<string, unknown> | null,
        createdAt: payment.createdAt.toISOString(),
        updatedAt: payment.updatedAt.toISOString(),
      },
      checkoutUrl,
      sandboxMode: env.paymentSandbox as true,
    };
  }

  async confirm(paymentId: string, transactionId: string, userId: string) {
    const payment = await prisma.payment.findUnique({ where: { id: paymentId } });
    if (!payment) throw new AppError('Payment not found', 404);
    if (payment.userId !== userId) throw new AppError('Forbidden', 403);

    const updated = await prisma.payment.update({
      where: { id: paymentId },
      data: {
        status: 'Success',
        transactionId: env.paymentSandbox ? `sandbox_${transactionId}` : transactionId,
      },
    });

    return {
      id: updated.id,
      userId: updated.userId,
      propertyId: updated.propertyId,
      bookingId: updated.bookingId,
      amount: updated.amount,
      currency: updated.currency,
      type: updated.type,
      status: updated.status as PaymentStatus,
      transactionId: updated.transactionId,
      metadata: updated.metadata as Record<string, unknown> | null,
      createdAt: updated.createdAt.toISOString(),
      updatedAt: updated.updatedAt.toISOString(),
    };
  }

  async getById(id: string, userId: string) {
    const payment = await prisma.payment.findUnique({ where: { id } });
    if (!payment) throw new AppError('Payment not found', 404);
    if (payment.userId !== userId) throw new AppError('Forbidden', 403);
    return payment;
  }
}

export const paymentService = new PaymentService();
