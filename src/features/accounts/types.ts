export type AccountType = 'checking' | 'savings' | 'credit';

export type Account = {
  id: string;
  name: string;
  type: AccountType;
  maskedNumber: string;
  balance: number;
  currency: 'USD';
};

