import { Module } from '@nestjs/common';
import { ReceiptController } from './receipt.controller';
import { ReceiptService } from './receipt.service';
import { ReceiptBuilderService } from './builder/receipt-builder.service';

@Module({
  controllers: [ReceiptController],
  providers: [
    ReceiptService,
    ReceiptBuilderService,
  ],
})
export class ReceiptModule {}
