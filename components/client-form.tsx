'use client';

import { useState } from 'react';
import { Client } from '@/lib/data-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';

interface ClientFormProps {
  client?: Client;
  onSubmit: (client: Omit<Client, 'id'>) => void;
  isLoading?: boolean;
}

export function ClientForm({ client, onSubmit, isLoading = false }: ClientFormProps) {
  const [formData, setFormData] = useState({
    name: client?.name || '',
    email: client?.email || '',
    phone: client?.phone || '',
    gstNumber: client?.gstNumber || '',
    address: client?.address || '',
    city: client?.city || '',
    state: client?.state || '',
    pinCode: client?.pinCode || '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (formData.email && !formData.email.includes('@')) {
      newErrors.email = 'Please enter a valid email';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit({
      name: formData.name,
      email: formData.email,
      phone: formData.phone || undefined,
      gstNumber: formData.gstNumber || undefined,
      address: formData.address || undefined,
      city: formData.city || undefined,
      state: formData.state || undefined,
      pinCode: formData.pinCode || undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
      {/* Basic Information */}
      <Card className="rounded-2xl border border-border/60 bg-card p-4 md:p-6 shadow-sm">
        <h3 className="text-[15px] md:text-lg font-semibold text-foreground mb-4 tracking-tight">Basic Information</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-[11px] uppercase tracking-wide font-semibold text-muted-foreground mb-2">
              Client Name *
            </label>
            <Input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., Acme Corporation"
              required
              className="h-10 rounded-xl border-border/60 bg-background text-[13px] shadow-none"

            />
            {errors.name && <p className="text-[11px] text-red-500 mt-1 font-medium">{errors.name}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
            <div>
              <label className="block text-[11px] uppercase tracking-wide font-semibold text-muted-foreground mb-2">
                Email *
              </label>
              <Input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="contact@example.com"
                required
                className="h-10 rounded-xl border-border/60 bg-background text-[13px] shadow-none"

              />
              {errors.email && <p className="text-[11px] text-red-500 mt-1 font-medium">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wide font-semibold text-muted-foreground mb-2">
                Phone Number
              </label>
              <Input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91-9876543210"
                className="h-10 rounded-xl border-border/60 bg-background text-[13px] shadow-none"

              />
            </div>
          </div>
        </div>
      </Card>

      {/* Tax Information */}
      <Card className="rounded-2xl border border-border/60 bg-card p-4 md:p-6 shadow-sm">
        <h3 className="text-[15px] md:text-lg font-semibold text-foreground mb-4 tracking-tight">Tax Information</h3>
        <div>
          <label className="block text-[11px] uppercase tracking-wide font-semibold text-muted-foreground mb-2">
            GST Number
          </label>
          <Input
            type="text"
            name="gstNumber"
            value={formData.gstNumber}
            onChange={handleChange}
            placeholder="27AAPFU0205H1Z0"
            className="h-10 rounded-xl border-border/60 bg-background text-[13px] font-mono tracking-wide"
          />
          <p className="text-[11px] text-muted-foreground mt-2">
            Format: 15 alphanumeric characters (optional)
          </p>
        </div>
      </Card>

      {/* Address Information */}
      <Card className="rounded-2xl border border-border/60 bg-card p-4 md:p-6 shadow-sm">
        <h3 className="text-[15px] md:text-lg font-semibold text-foreground mb-4 tracking-tight">Address</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-[11px] uppercase tracking-wide font-semibold text-muted-foreground mb-2">
              Street Address
            </label>
            <Input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="123 Business Park"
              className="h-10 rounded-xl border-border/60 bg-background text-[13px] shadow-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
            <div>
              <label className="block text-[11px] uppercase tracking-wide font-semibold text-muted-foreground mb-2">
                City
              </label>
              <Input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Bangalore"
                className="h-10 rounded-xl border-border/60 bg-background text-[13px] shadow-none"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wide font-semibold text-muted-foreground mb-2">
                State
              </label>
              <Input
                type="text"
                name="state"
                value={formData.state}
                onChange={handleChange}
                placeholder="Karnataka"
                className="h-10 rounded-xl border-border/60 bg-background text-[13px] shadow-none"

              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wide font-semibold text-muted-foreground mb-2">
                Pin Code
              </label>
              <Input
                type="text"
                name="pinCode"
                value={formData.pinCode}
                onChange={handleChange}
                placeholder="560001"
                className="h-10 rounded-xl border-border/60 bg-background text-[13px] shadow-none"
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Submit Button */}
      <Button
        type="submit"
        disabled={isLoading}
        className="w-full h-11 rounded-2xl text-[13px] font-semibold bg-primary hover:bg-primary/90 shadow-sm"
      >
        {isLoading ? 'Saving...' : client ? 'Update Client' : 'Add Client'}
      </Button>
    </form>
  );
}
