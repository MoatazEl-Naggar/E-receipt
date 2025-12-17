import { Body, Controller, Post } from '@nestjs/common';
import { ReceiptService } from './receipt.service';

@Controller('api/receipts')
export class ReceiptController {
  constructor(private readonly service: ReceiptService) {}

  // Build receipt payload (local validation / mapping)
  @Post('build')
  build(@Body() body: any) {
    return this.service.build(body);
  }

  // Submit receipt to ETA (NO signing)
  @Post('submit')
  submit(@Body() receipt: any) {
    return this.service.submit(receipt);
  }
}
