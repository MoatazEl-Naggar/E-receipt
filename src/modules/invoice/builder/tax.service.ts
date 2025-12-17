import { Injectable } from '@nestjs/common';
import { TaxableItem } from '../dto/taxable-item.dto';
import { InvoiceExternal } from '../../../shared/models/invoice-external.model';

@Injectable()
export class TaxService {
  calculateTaxes(netTotal: number, item: InvoiceExternal): TaxableItem[] {
    // This mirrors your C# logic path; adjust rates exactly as in your helpers.
    // Example structure:
    const taxes: TaxableItem[] = [];

    // VAT example (T1)
    const vatRate = 14;
    const vatAmount = this.round((netTotal * vatRate) / 100);
    taxes.push({
      taxType: 'T1',
      subType: 'No Sub',
      rate: vatRate,
      amount: vatAmount,
    });

    // Any other taxes based on item.taxProfile can be added here exactly
    return taxes;
  }

  calculateTaxableFees(items: TaxableItem[]): number {
    const sum = items
      .filter(t => {
        const n = Number(t.taxType.replace('T', ''));
        return n >= 5 && n <= 12;
      })
      .reduce((s, t) => s + t.amount, 0);

    return this.round(sum);
  }

  private round(v: number): number {
    return Math.round((v + Number.EPSILON) * 100) / 100;
  }
}
