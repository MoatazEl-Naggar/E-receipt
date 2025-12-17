import { Body, Controller, Post } from '@nestjs/common';
import { InvoiceService } from './invoice.service';
import { InvoiceExternal } from '../../shared/models/invoice-external.model';

@Controller('api/invoices')
export class InvoiceController {
  constructor(private readonly service: InvoiceService) {}

  @Post('build')
  build(@Body() rows: InvoiceExternal[]) {
    return this.service.build(rows);
  }

  @Post('sign')
  sign(@Body() document: any) {
    return this.service.sign(document);
  }

  @Post('submit')
  submit(@Body() signedDocument: any) {
    return this.service.submit(signedDocument);
  }
}
