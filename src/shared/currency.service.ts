import { Injectable } from '@nestjs/common';

export interface Currency {
  code: string;
}

@Injectable()
export class CurrencyService {
  private currencies: Currency[] = [
    { code: 'EGP' },
    { code: 'USD' },
    { code: 'EUR' },
  ];

  find(code: string): Currency | null {
    return this.currencies.find(c => c.code === code) ?? null;
  }

  resolveUnit(_: any): string {
    return 'EA';
  }
}
