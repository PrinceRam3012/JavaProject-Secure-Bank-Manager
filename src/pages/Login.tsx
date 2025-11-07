import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Wallet, Lock, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

const Login = () => {
  const [accountNumber, setAccountNumber] = useState('');
  const [pin, setPin] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const success = login(accountNumber, pin);
    if (success) {
      toast.success('Login successful!');
      navigate('/dashboard');
    } else {
      toast.error('Invalid credentials. Try: 1234567890 / 1234');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background via-background to-primary/5 p-4">
      <Card className="w-full max-w-md shadow-xl">
        <CardHeader className="space-y-4 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent shadow-lg">
            <Wallet className="h-8 w-8 text-primary-foreground" />
          </div>
          <div>
            <CardTitle className="text-3xl font-bold">SecureBank ATM</CardTitle>
            <CardDescription className="mt-2">
              Enter your credentials to access your account
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="accountNumber" className="flex items-center gap-2">
                <CreditCard className="h-4 w-4" />
                Account Number
              </Label>
              <Input
                id="accountNumber"
                type="text"
                placeholder="Enter account number"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                className="h-11"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="pin" className="flex items-center gap-2">
                <Lock className="h-4 w-4" />
                PIN
              </Label>
              <Input
                id="pin"
                type="password"
                placeholder="Enter 4-digit PIN"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                maxLength={4}
                className="h-11"
                required
              />
            </div>
            <Button type="submit" className="h-11 w-full bg-gradient-to-r from-primary to-accent hover:opacity-90">
              Login to Account
            </Button>
          </form>
          
          <div className="mt-6 rounded-lg bg-muted/50 p-4">
            <p className="text-center text-sm text-muted-foreground">
              Demo Credentials:
              <br />
              <span className="font-mono font-medium text-foreground">Account: 1234567890</span>
              <br />
              <span className="font-mono font-medium text-foreground">PIN: 1234</span>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
