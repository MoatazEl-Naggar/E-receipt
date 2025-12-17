import { Module } from '@nestjs/common';
import { InvoiceController } from './invoice.controller';
import { InvoiceService } from './invoice.service';
import { DocumentBuilderService } from './builder/document-builder.service';
import { TaxService } from './builder/tax.service';
import { IssuerService } from './builder/issuer.service';
import { ReceiverService } from './builder/receiver.service';
import { SettingsService } from '../settings/settings.service';
import { CurrencyService } from '../../shared/currency.service';
import { CmsSignService } from '../../shared/utils/cms-sign.service';

@Module({
  controllers: [InvoiceController],
  providers: [
    InvoiceService,
    DocumentBuilderService,
    TaxService,
    IssuerService,
    ReceiverService,
    SettingsService,
    CurrencyService,
    CmsSignService,
  ],
  exports: [InvoiceService],
})
export class InvoiceModule {}
