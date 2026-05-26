import { PaymentStatus, PaymentType } from '../enums';
export interface Payment {
    id: string;
    userId: string;
    propertyId: string | null;
    bookingId: string | null;
    amount: number;
    currency: string;
    type: PaymentType;
    status: PaymentStatus;
    transactionId: string | null;
    metadata: Record<string, unknown> | null;
    createdAt: string;
    updatedAt: string;
}
export interface CreatePaymentInput {
    propertyId?: string;
    bookingId?: string;
    amount: number;
    type: PaymentType;
}
export interface SandboxPaymentResponse {
    payment: Payment;
    checkoutUrl: string;
    sandboxMode: true;
}
