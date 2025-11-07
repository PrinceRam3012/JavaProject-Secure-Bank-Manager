import { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  accountNumber: string;
  balance: number;
}

interface Transaction {
  id: string;
  type: 'deposit' | 'withdraw';
  amount: number;
  date: Date;
  balance: number;
}

interface AuthContextType {
  user: User | null;
  transactions: Transaction[];
  login: (accountNumber: string, pin: string) => boolean;
  logout: () => void;
  deposit: (amount: number) => void;
  withdraw: (amount: number) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo user data
const DEMO_USER: User = {
  id: '1',
  name: 'John Doe',
  accountNumber: '1234567890',
  balance: 5000,
};

const DEMO_CREDENTIALS = {
  accountNumber: '1234567890',
  pin: '1234',
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: '1',
      type: 'deposit',
      amount: 1000,
      date: new Date(2025, 0, 1),
      balance: 4000,
    },
    {
      id: '2',
      type: 'withdraw',
      amount: 500,
      date: new Date(2025, 0, 5),
      balance: 5000,
    },
  ]);

  const login = (accountNumber: string, pin: string): boolean => {
    if (
      accountNumber === DEMO_CREDENTIALS.accountNumber &&
      pin === DEMO_CREDENTIALS.pin
    ) {
      setUser(DEMO_USER);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  const deposit = (amount: number) => {
    if (!user) return;
    
    const newBalance = user.balance + amount;
    setUser({ ...user, balance: newBalance });
    
    const newTransaction: Transaction = {
      id: Date.now().toString(),
      type: 'deposit',
      amount,
      date: new Date(),
      balance: newBalance,
    };
    setTransactions([newTransaction, ...transactions]);
  };

  const withdraw = (amount: number): boolean => {
    if (!user || user.balance < amount) return false;
    
    const newBalance = user.balance - amount;
    setUser({ ...user, balance: newBalance });
    
    const newTransaction: Transaction = {
      id: Date.now().toString(),
      type: 'withdraw',
      amount,
      date: new Date(),
      balance: newBalance,
    };
    setTransactions([newTransaction, ...transactions]);
    return true;
  };

  return (
    <AuthContext.Provider value={{ user, transactions, login, logout, deposit, withdraw }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
