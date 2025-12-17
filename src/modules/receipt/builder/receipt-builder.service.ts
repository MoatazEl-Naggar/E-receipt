import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';

@Injectable()
export class ReceiptBuilderService {
  buildReceipt(payload: any) {
    return {
      header: {
        uuid: payload.uuid,
        receiptNumber: payload.receiptNumber,
        dateTimeIssued: payload.dateTimeIssued,
        receiptType: 'S',
        currency: 'EGP',
      },

      seller: {
        taxRegistrationNumber: payload.taxRegistrationNumber,
        branchCode: payload.branchCode || '0',
        deviceSerialNumber: payload.deviceSerialNumber || 'POS-DEV-001',
      },

      buyer: {
        type: 'P',
      },

      itemData: payload.items,

      totalSales: payload.totalSales,
      netAmount: payload.netAmount,
      taxTotals: payload.taxTotals,
      totalAmount: payload.totalAmount,

      paymentMethod: payload.paymentMethod || 'C',
    };
  }
}
