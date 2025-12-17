export interface Product {
  unitCode?: string;
}

export interface InvoiceExternal {
  // header
  invoiceId: string;
  invoiceType: string; // already enum-displayed upstream
  date: Date;

  // issuer/payment
  bankName?: string;
  bankAddress?: string;
  bankAccountNo?: string;
  bankAccountIBAN?: string;
  swiftCode?: string;
  paymentTerms?: string;

  // references
  purchaseOrderReference?: string;
  purchaseOrderDescription?: string;
  salesOrderReference?: string;
  salesOrderDescription?: string;

  // discounts
  extraInvoiceDiscount?: number;

  // line fields
  itemId?: string;
  itemName?: string;
  itemCode: string;
  salesPrice: number;
  qty: number;
  discountAmount?: number;
  itemsDiscountAfterTax?: number;

  currency?: string;
  exchangeRate?: number;

  product?: Product;

  // taxes source fields (whatever your GetTaxs used)
  taxProfile?: any;
}
