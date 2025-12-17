import { Injectable } from '@nestjs/common';
import { Document } from '../dto/document.dto';
import { InvoiceLine } from '../dto/invoice-line.dto';
import { Payment } from '../dto/payment.dto';
import { TaxTotal } from '../dto/tax-total.dto';
import { Discount } from '../dto/discount.dto';
import { UnitValue } from '../dto/unit-value.dto';
import { Signature } from '../dto/signature.dto';

import { InvoiceExternal } from '../../../shared/models/invoice-external.model';
import { TaxService } from './tax.service';
import { IssuerService } from './issuer.service';
import { ReceiverService } from './receiver.service';
import { SettingsService } from '../../settings/settings.service';
import { CurrencyService } from '../../../shared/currency.service';

@Injectable()
export class DocumentBuilderService {
  private readonly DEFAULT_ZERO = 0;

  constructor(
    private readonly taxService: TaxService,
    private readonly issuerService: IssuerService,
    private readonly receiverService: ReceiverService,
    private readonly settings: SettingsService,
    private readonly currencyService: CurrencyService,
  ) {}

  buildDocument(invoices: InvoiceExternal[]): Document | null {
    const header = invoices[0];
    if (!header) return null;

    const invoiceLines = this.buildInvoiceLines(invoices);

    const totalDiscountAmount = this.round(
      invoiceLines.reduce((s, x) => s + x.discount.amount, 0),
    );

    const totalSalesAmount = this.round(
      invoiceLines.reduce((s, x) => s + x.salesTotal, 0),
    );

    const netAmount = this.round(
      invoiceLines.reduce((s, x) => s + x.netTotal, 0),
    );

    const totalItemsDiscountAmount = this.round(
      invoiceLines.reduce((s, x) => s + x.itemsDiscount, 0),
    );

    const totalAmount = this.round(
      invoiceLines.reduce((s, x) => s + x.total, 0) -
        (header.extraInvoiceDiscount ?? 0),
    );

    const taxTotals = this.buildTaxTotals(invoiceLines);

    const payment: Payment = {
      bankAccountIBAN: header.bankAccountIBAN ?? '',
      bankName: header.bankName ?? '',
      bankAccountNo: header.bankAccountNo ?? '',
      bankAddress: header.bankAddress ?? '',
      swiftCode: header.swiftCode ?? '',
      terms: header.paymentTerms ?? '',
    };

    const issuedDate =
  header.date instanceof Date
    ? header.date
    : new Date(header.date);

if (isNaN(issuedDate.getTime())) {
  throw new Error('Invalid invoice date');
}

const minutesOffset =
  this.settings.environment === 'Production' ? -1 : 0;

const document: Document = {
  issuer: this.issuerService.buildIssuer(header),
  receiver: this.receiverService.buildReceiver(totalAmount, header),

  documentType: header.invoiceType,
  documentTypeVersion: this.settings.documentTypeVersion,

      dateTimeIssued: new Date(
        issuedDate.getTime() + minutesOffset * 60000,
      ).toISOString()
       .replace('.000Z', 'Z'),

  taxpayerActivityCode: this.settings.activityCode,
  internalID: header.invoiceId,

  purchaseOrderReference: header.purchaseOrderReference ?? '',
  purchaseOrderDescription: header.purchaseOrderDescription ?? '',
  salesOrderReference: header.salesOrderReference ?? '',
  salesOrderDescription: header.salesOrderDescription ?? '',

  payment,
  delivery: {},
  invoiceLines,

  totalDiscountAmount,
  totalSalesAmount,
  netAmount,
  taxTotals,
  totalAmount,

  extraDiscountAmount: header.extraInvoiceDiscount ?? this.DEFAULT_ZERO,
  totalItemsDiscountAmount,

  signatures: [] as Signature[],
};


    return document.receiver ? document : null;
  }

  private buildInvoiceLines(items: InvoiceExternal[]): InvoiceLine[] {
    return items.map((item) => {
      const exchangeRate = item.exchangeRate || 1;
      const qty = this.round(item.qty);
      const salesPrice = this.round(item.salesPrice * exchangeRate);

      const salesTotal = this.round(salesPrice * qty);

      let discountAmount = this.round(
        (item.discountAmount ?? 0) * exchangeRate,
      );

      let discountRate =
        salesTotal > 0
          ? this.round((discountAmount / salesTotal) * 100)
          : 0;

      if (discountAmount === 0) {
        discountAmount = this.DEFAULT_ZERO;
        discountRate = this.DEFAULT_ZERO;
      }

      const netTotal = this.round(salesTotal - discountAmount);

      const taxableItems = this.taxService.calculateTaxes(netTotal, item);

      const t4 = taxableItems
        .filter((t) => t.taxType === 'T4')
        .reduce((s, t) => s + t.amount, 0);

      const allTax = taxableItems
        .filter((t) => t.taxType !== 'T4')
        .reduce((s, t) => s + t.amount, 0);

      const itemsDiscountAfterTax = this.round(
        item.itemsDiscountAfterTax ?? 0,
      );

      const total = this.round(netTotal + allTax - t4 - itemsDiscountAfterTax);

      return {
        description: item.itemName ?? '',
        itemCode: item.itemCode,
        internalCode: item.itemId || '1',
        itemType: item.itemCode?.startsWith('EG') ? 'EGS' : 'GS1',
        unitType: this.currencyService.resolveUnit(item),
        quantity: qty,

        unitValue: this.buildUnitValue(
          salesPrice,
          item.salesPrice,
          item.currency ?? 'EGP',
          exchangeRate,
        ),

        salesTotal,
        netTotal,
        total,

        totalTaxableFees: this.taxService.calculateTaxableFees(taxableItems),
        taxableItems,

        itemsDiscount: itemsDiscountAfterTax,
        valueDifference: this.DEFAULT_ZERO,

        discount: {
          amount: discountAmount,
          rate: discountRate,
        } as Discount,
      };
    });
  }

  private buildTaxTotals(lines: InvoiceLine[]): TaxTotal[] {
    const map = new Map<string, number>();

    lines.forEach((l) =>
      l.taxableItems.forEach((t) =>
        map.set(t.taxType, (map.get(t.taxType) || 0) + t.amount),
      ),
    );

    const totals = [...map.entries()]
      .filter(([, amount]) => amount >= 0)
      .map(([taxType, amount]) => ({
        taxType,
        amount: this.round(amount),
      }));

    return totals.length
      ? totals
      : [{ taxType: 'T1', amount: this.DEFAULT_ZERO }];
  }

  private buildUnitValue(
    amountEGP: number,
    amountSold: number,
    currency: string,
    rate: number,
  ): UnitValue {
    const curr = this.currencyService.find(currency);

    if (!curr || curr.code === 'EGP') {
      return {
        amountEGP,
        currencySold: 'EGP',
        currencyExchangeRate: this.DEFAULT_ZERO,
        amountSold: this.DEFAULT_ZERO,
      };
    }

    return {
      amountEGP,
      currencySold: currency.toUpperCase(),
      currencyExchangeRate: rate,
      amountSold,
    };
  }

  private round(value: number): number {
    return Math.round((value + Number.EPSILON) * 100) / 100;
  }
}
