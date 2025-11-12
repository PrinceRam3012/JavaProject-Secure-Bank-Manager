import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/contexts/AuthContext';
import { Wallet, ArrowUpCircle, ArrowDownCircle, Receipt, DollarSign } from 'lucide-react';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

const Dashboard = () => {
  const { user, transactions, deposit, withdraw } = useAuth();
  const [showDeposit, setShowDeposit] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [showStatement, setShowStatement] = useState(false);
  const [amount, setAmount] = useState('');

  const handleDeposit = () => {
    const value = parseFloat(amount);
    if (isNaN(value) || value <= 0) {
      toast.error('Invalid amount! Amount must be greater than 0.');
      return;
    }
    deposit(value);
    toast.success(`Successfully deposited $${value.toFixed(2)}`);
    setAmount('');
    setShowDeposit(false);
  };

  const handleWithdraw = () => {
    const value = parseFloat(amount);
    if (isNaN(value) || value <= 0) {
      toast.error('Invalid amount! Amount must be greater than 0.');
      return;
    }
    const success = withdraw(value);
    if (success) {
      toast.success(`Successfully withdrew $${value.toFixed(2)}`);
      setAmount('');
      setShowWithdraw(false);
    } else {
      if (value > (user?.balance || 0)) {
        toast.error('Insufficient funds! Your balance is insufficient.');
      } else {
        toast.error('Withdrawal failed! Please try again.');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Welcome back, {user?.name}!</h1>
          <p className="text-muted-foreground">Manage your account and transactions</p>
        </div>

        <div className="mb-8">
          <Card className="overflow-hidden shadow-lg" style={{ boxShadow: 'var(--shadow-card)' }}>
            <div className="h-2 bg-gradient-to-r from-primary to-accent" />
            <CardHeader className="bg-gradient-to-br from-card to-primary/5">
              <CardTitle className="flex items-center gap-2">
                <Wallet className="h-5 w-5" />
                Current Balance
              </CardTitle>
              <CardDescription>Your available funds</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                ${user?.balance.toFixed(2)}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card 
            className="cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1" 
            style={{ transition: 'var(--transition-smooth)' }}
            onClick={() => {}}
          >
            <CardHeader>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <DollarSign className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="mt-4">Check Balance</CardTitle>
              <CardDescription>View your current balance</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-primary">${user?.balance.toFixed(2)}</p>
            </CardContent>
          </Card>

          <Card 
            className="cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1" 
            style={{ transition: 'var(--transition-smooth)' }}
            onClick={() => setShowDeposit(true)}
          >
            <CardHeader>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                <ArrowUpCircle className="h-6 w-6 text-accent" />
              </div>
              <CardTitle className="mt-4">Deposit</CardTitle>
              <CardDescription>Add money to your account</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full bg-gradient-to-r from-accent to-accent/80">
                Make Deposit
              </Button>
            </CardContent>
          </Card>

          <Card 
            className="cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1" 
            style={{ transition: 'var(--transition-smooth)' }}
            onClick={() => setShowWithdraw(true)}
          >
            <CardHeader>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-destructive/10">
                <ArrowDownCircle className="h-6 w-6 text-destructive" />
              </div>
              <CardTitle className="mt-4">Withdraw</CardTitle>
              <CardDescription>Take money from account</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground">
                Make Withdrawal
              </Button>
            </CardContent>
          </Card>

          <Card 
            className="cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1" 
            style={{ transition: 'var(--transition-smooth)' }}
            onClick={() => setShowStatement(true)}
          >
            <CardHeader>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Receipt className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="mt-4">Mini Statement</CardTitle>
              <CardDescription>View recent transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">
                View Statement
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>

      <Dialog open={showDeposit} onOpenChange={setShowDeposit}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <ArrowUpCircle className="h-5 w-5 text-accent" />
              Deposit Money
            </DialogTitle>
            <DialogDescription>
              Enter the amount you want to deposit
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="deposit-amount">Amount ($)</Label>
              <Input
                id="deposit-amount"
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                step="0.01"
                min="0"
              />
            </div>
            <Button onClick={handleDeposit} className="w-full bg-gradient-to-r from-accent to-accent/80">
              Confirm Deposit
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showWithdraw} onOpenChange={setShowWithdraw}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <ArrowDownCircle className="h-5 w-5 text-destructive" />
              Withdraw Money
            </DialogTitle>
            <DialogDescription>
              Enter the amount you want to withdraw
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="withdraw-amount">Amount ($)</Label>
              <Input
                id="withdraw-amount"
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                step="0.01"
                min="0"
              />
            </div>
            <div className="rounded-lg bg-muted p-3">
              <p className="text-sm text-muted-foreground">
                Available balance: <span className="font-medium text-foreground">${user?.balance.toFixed(2)}</span>
              </p>
            </div>
            <Button onClick={handleWithdraw} variant="destructive" className="w-full">
              Confirm Withdrawal
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showStatement} onOpenChange={setShowStatement}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Receipt className="h-5 w-5 text-primary" />
              Mini Statement
            </DialogTitle>
            <DialogDescription>
              Your recent transaction history
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {transactions.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No transactions found.</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Current Balance: ${user?.balance.toFixed(2)}
                </p>
              </div>
            ) : (
              <>
                <div className="text-sm text-muted-foreground mb-2">
                  Last 5 Transactions:
                </div>
                {transactions.slice(0, 5).map((transaction) => (
                  <div
                    key={transaction.id}
                    className="flex items-center justify-between rounded-lg border p-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-full ${
                        transaction.type === 'deposit' ? 'bg-accent/10' : 'bg-destructive/10'
                      }`}>
                        {transaction.type === 'deposit' ? (
                          <ArrowUpCircle className="h-5 w-5 text-accent" />
                        ) : (
                          <ArrowDownCircle className="h-5 w-5 text-destructive" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium uppercase">{transaction.type}</p>
                        <p className="text-sm text-muted-foreground">
                          {transaction.date.toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-lg font-semibold ${
                        transaction.type === 'deposit' ? 'text-accent' : 'text-destructive'
                      }`}>
                        {transaction.type === 'deposit' ? '+' : '-'}${transaction.amount.toFixed(2)}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Balance After: ${transaction.balance.toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
                <div className="mt-4 pt-4 border-t">
                  <p className="text-sm text-muted-foreground">
                    Current Balance: <span className="font-semibold text-foreground">${user?.balance.toFixed(2)}</span>
                  </p>
                </div>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Dashboard;
