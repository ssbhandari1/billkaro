'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AuthProvider, useAuth } from '@/lib/auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { AlertCircle } from 'lucide-react';

function LoginContent() {
  const router = useRouter();
  const { user, login, signup } = useAuth();
  const [isSignup, setIsSignup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: 'demo@billkaro.com',
    password: 'demo123',
    name: 'Demo User',
    businessName: 'My Business',
  });

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      router.push('/dashboard');
    }
  }, [user, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isSignup) {
        await signup(formData.email, formData.password, formData.name, formData.businessName);
      } else {
        await login(formData.email, formData.password);
      }
      router.push('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 flex items-center justify-center px-4 py-6">
      <div className="relative w-full max-w-sm">
        {/* Logo / Header */}
        <div className="text-center mb-6">
          {/* Logo */}
          <div className="mx-auto mb-4 h-14 w-14 rounded-2xl bg-primary flex items-center justify-center shadow-lg">
            <span className="text-xl font-bold text-primary-foreground">
              BK
            </span>
          </div>

          <h1 className="text-[28px] font-bold tracking-tight text-foreground">
            BillKaro
          </h1>

          <p className="text-[13px] text-muted-foreground mt-1">
            Smart GST invoicing for modern businesses
          </p>
        </div>

        <div className="absolute inset-0 overflow-hidden pointer-events-none">
  <div className="absolute top-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
</div>

        {/* Card */}
        <Card className="rounded-3xl border border-border/60 bg-card/90 backdrop-blur-xl p-5 shadow-[0_10px_40px_rgba(0,0,0,0.08)]">
          <h2 className="text-[22px] font-bold tracking-tight text-foreground mb-1">
            <p className="text-[12px] text-muted-foreground mb-5">
              {isSignup
                ? 'Create your business account'
                : 'Login to continue managing invoices'}
            </p>
          </h2>

          {error && (
            <div className="mb-4 rounded-2xl border border-red-500/20 bg-red-500/5 p-3 flex gap-2">
              <AlertCircle size={18} className="text-destructive flex-shrink-0" />
              <p className="text-sm text-destructive">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            {isSignup && (
              <>
                <div>
                  <label className="block text-[12px] font-semibold text-foreground mb-2">
                    Full Name
                  </label>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className="h-11 rounded-2xl border-border/60 bg-muted/30 text-[13px] shadow-none focus-visible:ring-1"
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-semibold text-foreground mb-2">
                    Business Name
                  </label>
                  <Input
                    type="text"
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleChange}
                    placeholder="Your business name"
                    required
                    className="h-11 rounded-2xl border-border/60 bg-muted/30 text-[13px] shadow-none focus-visible:ring-1"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-[12px] font-semibold text-foreground mb-2">
                Email Address
              </label>
              <Input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                className="h-11 rounded-2xl border-border/60 bg-muted/30 text-[13px] shadow-none focus-visible:ring-1"

              />
            </div>

            <div>
              <label className="block text-[12px] font-semibold text-foreground mb-2">
                Password
              </label>
              <Input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
                className="h-11 rounded-2xl border-border/60 bg-muted/30 text-[13px] shadow-none focus-visible:ring-1"
              />
            </div>

            <Button
              type="submit"
              className="
    w-full
    h-11
    rounded-2xl
    text-[13px]
    font-semibold
    shadow-md
    bg-primary
    hover:bg-primary/90
    transition-all
  "
              disabled={loading}
            >
              {loading ? 'Loading...' : isSignup ? 'Create Account' : 'Sign In'}
            </Button>
          </form>

          <div className="mt-5 text-center">
            <p className="text-[12px] text-muted-foreground">
              {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
              <button
                onClick={() => {
                  setIsSignup(!isSignup);
                  setError('');
                }}
                className="text-primary font-semibold hover:opacity-80 transition-opacity"
              >
                {isSignup ? 'Sign In' : 'Sign Up'}
              </button>
            </p>
          </div>

          {/* Demo credentials */}
          <div className="mt-5 rounded-2xl border border-border/60 bg-muted/30 p-3">
            <p className="text-[11px] font-bold uppercase tracking-wide text-foreground mb-1">Demo Credentials:</p>
            <p className="text-[11px] text-muted-foreground font-mono">demo@billkaro.com / demo123</p>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <AuthProvider>
      <LoginContent />
    </AuthProvider>
  );
}
