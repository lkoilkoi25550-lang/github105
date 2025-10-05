export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  minQuantity?: number;
}

export interface Expense {
  id: string;
  description: string;
  amount: number;
  date: string;
}

export interface InvoiceItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number; // price per unit at the time of sale
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  date: string;
  items: InvoiceItem[];
  totalAmount: number;
  customerName?: string;
}