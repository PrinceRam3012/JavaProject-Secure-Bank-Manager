import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { apiService } from '@/services/api';
import { toast } from 'sonner';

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
  login: (accountNumber: string, pin: string) => Promise<boolean>;
  logout: () => Promise<void>;
  deposit: (amount: number) => Promise<void>;
  withdraw: (amount: number) => Promise<boolean>;
  refreshTransactions: () => Promise<void>;
  refreshBalance: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  // Load transactions when user is logged in
  useEffect(() => {
    if (user) {
      refreshTransactions();
      refreshBalance();
    }
  }, [user]);

  const login = async (accountNumber: string, pin: string): Promise<boolean> => {
    try {
      console.log('AuthContext: Attempting login for account:', accountNumber);
      const userData = await apiService.login(accountNumber, pin);
      console.log('AuthContext: Login successful, setting user:', userData);
      setUser(userData);
      // useEffect will automatically call refreshTransactions when user is set
      return true;
    } catch (error: any) {
      console.error('AuthContext: Login error:', error);
      // Show the actual error message to the user
      toast.error(error.message || 'Login failed. Please check your credentials and ensure the backend is running.');
      return false;
    }
  };

  const logout = async () => {
    if (user) {
      try {
        await apiService.logout(user.accountNumber);
      } catch (error) {
        console.error('Logout error:', error);
      }
    }
    setUser(null);
    setTransactions([]);
  };

  const refreshBalance = async () => {
    if (!user) return;
    
    try {
      const balance = await apiService.getBalance(user.accountNumber);
      setUser({ ...user, balance });
    } catch (error) {
      console.error('Error refreshing balance:', error);
    }
  };

  const refreshTransactions = async () => {
    if (!user) return;
    
    try {
      const transactionData = await apiService.getTransactions(user.accountNumber);
      setTransactions(transactionData);
    } catch (error) {
      console.error('Error refreshing transactions:', error);
    }
  };

  const deposit = async (amount: number): Promise<void> => {
    if (!user) return;
    
    try {
      const result = await apiService.deposit(user.accountNumber, amount);
      setUser({ ...user, balance: result.balance });
      await refreshTransactions();
    } catch (error: any) {
      throw error;
    }
  };

  const withdraw = async (amount: number): Promise<boolean> => {
    if (!user) return false;
    
    try {
      const result = await apiService.withdraw(user.accountNumber, amount);
      setUser({ ...user, balance: result.balance });
      await refreshTransactions();
      return true;
    } catch (error: any) {
      throw error;
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      transactions, 
      login, 
      logout, 
      deposit, 
      withdraw,
      refreshTransactions,
      refreshBalance
    }}>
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
