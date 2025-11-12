const API_BASE_URL = 'http://localhost:8081/api/atm';

export interface User {
  id: string;
  name: string;
  accountNumber: string;
  balance: number;
}

export interface Transaction {
  id: string;
  type: 'deposit' | 'withdraw';
  amount: number;
  date: Date;
  balance: number;
}

export interface LoginRequest {
  accountNumber: string;
  pin: string;
}

export interface AmountRequest {
  amount: number;
}

class ApiService {
  async login(accountNumber: string, pin: string): Promise<User> {
    console.log('Attempting login with:', { accountNumber, pin });
    
    try {
      const response = await fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ accountNumber, pin }),
      });

      console.log('Login response status:', response.status);
      console.log('Login response ok:', response.ok);

      if (!response.ok) {
        const error = await response.json();
        console.error('Login error response:', error);
        throw new Error(error.message || 'Login failed');
      }

      const userData = await response.json();
      console.log('Login successful, user data:', userData);
      return userData;
    } catch (error: any) {
      console.error('Login fetch error:', error);
      if (error.message) {
        throw error;
      }
      // Network error or CORS issue
      if (error instanceof TypeError) {
        throw new Error('Cannot connect to backend server. Please make sure the backend is running on http://localhost:8081');
      }
      throw new Error('Login failed: ' + (error.message || 'Unknown error'));
    }
  }

  async getBalance(accountNumber: string): Promise<number> {
    const response = await fetch(`${API_BASE_URL}/balance/${accountNumber}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to get balance');
    }

    const data = await response.json();
    return data.balance;
  }

  async deposit(accountNumber: string, amount: number): Promise<{ message: string; balance: number }> {
    const response = await fetch(`${API_BASE_URL}/deposit/${accountNumber}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ amount }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Deposit failed');
    }

    return response.json();
  }

  async withdraw(accountNumber: string, amount: number): Promise<{ message: string; balance: number }> {
    const response = await fetch(`${API_BASE_URL}/withdraw/${accountNumber}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ amount }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Withdrawal failed');
    }

    return response.json();
  }

  async getTransactions(accountNumber: string): Promise<Transaction[]> {
    const response = await fetch(`${API_BASE_URL}/transactions/${accountNumber}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to get transactions');
    }

    const data = await response.json();
    // Convert date strings to Date objects
    return data.map((t: any) => ({
      ...t,
      date: new Date(t.date),
    }));
  }

  async logout(accountNumber: string): Promise<void> {
    await fetch(`${API_BASE_URL}/logout/${accountNumber}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
}

export const apiService = new ApiService();

