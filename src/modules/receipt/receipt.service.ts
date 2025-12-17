import { Injectable } from '@nestjs/common';
import axios from 'axios';
import { ReceiptBuilderService } from './builder/receipt-builder.service';

@Injectable()
export class ReceiptService {
  constructor(
    private readonly builder: ReceiptBuilderService,
  ) {}

  // Build POS receipt payload
  build(body: any) {
    return this.builder.buildReceipt(body);
  }

  // Submit receipt to ETA (NO signing)
  async submit(receipt: any) {
    const url = `${process.env.ETA_BASE_URL}/api/v1/receiptsubmissions`;

    const res = await axios.post(
      url,
      { receipts: [receipt] },
      {
        headers: {
          Authorization: `Bearer ${process.env.ETA_TOKEN}`,
          'Content-Type': 'application/json',
        },
      },
    );

    return res.data;
  }
}
