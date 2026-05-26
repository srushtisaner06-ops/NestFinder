import { BookingStatus, CreateBookingInput } from '@nestfinder/shared';
import { prisma } from '../config/database';
import { AppError } from '../middleware/errorHandler';

export class BookingService {
  async listForUser(userId: string, role: string) {
    const where =
      role === 'OWNER'
        ? { property: { ownerId: userId } }
        : { renterId: userId };

    const bookings = await prisma.booking.findMany({
      where,
      include: {
        property: {
          select: {
            id: true,
            title: true,
            address: true,
            city: true,
            images: true,
            price: true,
          },
        },
      },
      orderBy: { visitDate: 'asc' },
    });

    return bookings.map((b) => ({
      id: b.id,
      propertyId: b.propertyId,
      renterId: b.renterId,
      visitDate: b.visitDate.toISOString().split('T')[0],
      visitTime: b.visitTime,
      status: b.status as BookingStatus,
      notes: b.notes,
      createdAt: b.createdAt.toISOString(),
      updatedAt: b.updatedAt.toISOString(),
      property: b.property,
    }));
  }

  async create(renterId: string, input: CreateBookingInput) {
    const property = await prisma.property.findUnique({ where: { id: input.propertyId } });
    if (!property) throw new AppError('Property not found', 404);

    const booking = await prisma.booking.create({
      data: {
        propertyId: input.propertyId,
        renterId,
        visitDate: new Date(input.visitDate),
        visitTime: input.visitTime,
        notes: input.notes,
      },
    });

    return {
      id: booking.id,
      propertyId: booking.propertyId,
      renterId: booking.renterId,
      visitDate: booking.visitDate.toISOString().split('T')[0],
      visitTime: booking.visitTime,
      status: booking.status as BookingStatus,
      notes: booking.notes,
      createdAt: booking.createdAt.toISOString(),
      updatedAt: booking.updatedAt.toISOString(),
    };
  }

  async cancel(id: string, userId: string) {
    const booking = await prisma.booking.findUnique({ where: { id } });
    if (!booking) throw new AppError('Booking not found', 404);
    if (booking.renterId !== userId) throw new AppError('Forbidden', 403);

    const updated = await prisma.booking.update({
      where: { id },
      data: { status: 'Cancelled' },
    });

    return {
      id: updated.id,
      propertyId: updated.propertyId,
      renterId: updated.renterId,
      visitDate: updated.visitDate.toISOString().split('T')[0],
      visitTime: updated.visitTime,
      status: updated.status as BookingStatus,
      notes: updated.notes,
      createdAt: updated.createdAt.toISOString(),
      updatedAt: updated.updatedAt.toISOString(),
    };
  }
}

export const bookingService = new BookingService();
