'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Check, LogOut, ChevronRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [businessInfo, setBusinessInfo] = useState({
    name: user?.businessName || '',
    gstNumber: user?.gstNumber || '',
    panNumber: user?.panNumber || '',
    email: user?.email || '',
  });

  const [companySeal, setCompanySeal] = useState<string | null>(null);
  const [savedMessage, setSavedMessage] = useState('');

  const handleLogout = () => {
    logout();
    router.replace('/login');
  };

  const handleBusinessInfoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setBusinessInfo(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveBusinessInfo = () => {
    setSavedMessage('✓ Business information updated');
    setTimeout(() => setSavedMessage(''), 3000);
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setCompanySeal(event.target?.result as string);
        setSavedMessage('✓ Logo uploaded successfully');
        setTimeout(() => setSavedMessage(''), 3000);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-md mx-auto px-3 py-3 space-y-4">
      {/* Account Info Header */}
      <div className="rounded-2xl border border-border/60 bg-card p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center">
            <span className="text-sm font-bold text-primary">
              {user?.name?.charAt(0)}
            </span>
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-[11px] uppercase tracking-wide text-muted-foreground font-medium">
              Account
            </p>

            <p className="font-semibold text-[14px] truncate mt-0.5">
              {user?.name}
            </p>

            <p className="text-[12px] text-muted-foreground truncate">
              {user?.email}
            </p>
          </div>
        </div>
      </div>

      {/* Success Message */}
      {savedMessage && (
        <div className="rounded-xl border border-green-500/20 bg-green-500/10 px-3 py-2.5 flex items-center gap-2 shadow-sm">          <Check size={16} className="text-accent flex-shrink-0" />
          <p className="text-[12px] font-medium text-green-600">{savedMessage}</p>
        </div>
      )}

      {/* Business Information Section */}
      <div className="space-y-3">
        <p className="text-[11px] uppercase tracking-[0.15em] font-bold text-muted-foreground px-1">BUSINESS PROFILE</p>

        {/* Business Name */}
        <div className="bg-card rounded-2xl p-4 border border-border/60 shadow-sm">
          <label className="block text-[11px] uppercase tracking-wide font-semibold text-muted-foreground mb-2">Business Name</label>
          <Input
            type="text"
            name="name"
            value={businessInfo.name}
            onChange={handleBusinessInfoChange}
            placeholder="Your business name"
            className="h-10 rounded-xl border-border/60 bg-background text-[13px] shadow-none"
          />
        </div>

        {/* Email */}
        <div className="bg-card rounded-2xl p-4 border border-border/60 shadow-sm">
          <label className="block text-[11px] uppercase tracking-wide font-semibold text-muted-foreground mb-2">Email Address</label>
          <Input
            type="email"
            name="email"
            value={businessInfo.email}
            onChange={handleBusinessInfoChange}
            placeholder="business@example.com"
            className="h-10 rounded-xl border-border/60 bg-background text-[13px] shadow-none"
          />
        </div>

        {/* GST Number */}
        <div className="bg-card rounded-2xl p-4 border border-border/60 shadow-sm">
          <label className="block text-[11px] uppercase tracking-wide font-semibold text-muted-foreground mb-2">GST Number</label>
          <Input
            type="text"
            name="gstNumber"
            value={businessInfo.gstNumber}
            onChange={handleBusinessInfoChange}
            placeholder="27AAPFU0205H1Z0"
            className="h-10 rounded-xl border-border/60 bg-background text-[13px] font-mono tracking-wide"
          />
        </div>

        {/* PAN Number */}
        <div className="bg-card rounded-2xl p-4 border border-border/60 shadow-sm">
          <label className="block text-[11px] uppercase tracking-wide font-semibold text-muted-foreground mb-2">PAN Number</label>
          <Input
            type="text"
            name="panNumber"
            value={businessInfo.panNumber}
            onChange={handleBusinessInfoChange}
            placeholder="AAAPF1234X"
            className="h-10 rounded-xl border-border/60 bg-background text-[13px] font-mono tracking-wide"
          />
        </div>

        <Button
          onClick={handleSaveBusinessInfo}
          className="w-full h-10 rounded-xl text-[13px] font-semibold shadow-sm"
        >
          <Check className="h-4 w-4 mr-2" />
          Save Profile
        </Button>
      </div>

      {/* Invoice Settings Section */}
      <div className="space-y-2">
        <p className="text-[11px] uppercase tracking-[0.15em] font-bold text-muted-foreground px-1">INVOICE SETTINGS</p>

        {/* Logo Upload */}
        <div className="bg-card rounded-2xl p-4 border border-border/60 shadow-sm">
          <label className="block text-xs text-muted-foreground mb-3">Company Logo</label>
          <label className="flex flex-col items-center justify-center w-full px-4 py-7 border border-dashed border-border rounded-2xl cursor-pointer hover:border-primary/40 bg-muted/20 transition-all">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
              <span className="text-primary text-lg">+</span>
            </div>

            <p className="text-[13px] font-medium text-foreground">
              Upload Company Logo
            </p>

            <p className="text-[11px] text-muted-foreground mt-1">
              PNG or JPG up to 2MB
            </p>

            <input
              type="file"
              accept="image/*"
              onChange={handleLogoUpload}
              className="hidden"
            />
          </label>
          {companySeal && (
            <div className="mt-4 w-24 h-24 border border-border/60 rounded-2xl overflow-hidden mx-auto bg-background shadow-sm">
              <img
                src={companySeal}
                alt="Company logo"
                className="w-full h-full object-contain p-1"
              />
            </div>
          )}
        </div>

        {/* GST Rate */}
        <div className="bg-card rounded-2xl p-4 border border-border/60 shadow-sm">
          <label className="block text-[11px] uppercase tracking-wide font-semibold text-muted-foreground mb-2">Default GST Rate (%)</label>
          <Input
            type="number"
            placeholder="18"
            defaultValue="18"
            className="h-10 rounded-xl border-border/60 bg-background text-[13px] shadow-none"
          />
        </div>

        <Button
          onClick={handleSaveBusinessInfo}
          className="w-full h-10 rounded-xl text-[13px] font-semibold shadow-sm"
        >
          <Check className="h-4 w-4 mr-2" />
          Save Settings
        </Button>
      </div>

      {/* Account Section */}
      <div className="space-y-2">
        <p className="text-[11px] uppercase tracking-[0.15em] font-bold text-muted-foreground px-1">ACCOUNT</p>

        <button
        onClick={handleLogout}
          className="w-full bg-card rounded-2xl p-4 border border-border/60 flex items-center justify-between hover:border-red-500/30 transition-all text-left shadow-sm"
        >
          <div className="flex items-center gap-3">
            <LogOut className="h-4 w-4 text-red-500 flex-shrink-0" />
            <span className="text-[13px] font-semibold">Sign Out</span>
          </div>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
        </button>
      </div>

      <div className="h-4" />
    </div>
  );
}
