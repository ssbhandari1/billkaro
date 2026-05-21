'use client';

import { useState } from 'react';
import { useData, Invoice, InvoiceItem } from '@/lib/data-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Trash2, Plus } from 'lucide-react';

interface InvoiceFormProps {
  invoice?: Invoice;
  onSubmit: (invoice: Omit<Invoice, 'id'>) => void;
  isLoading?: boolean;
}

export function InvoiceForm({ invoice, onSubmit, isLoading = false }: InvoiceFormProps) {
  const { clients } = useData();
  const [formData, setFormData] = useState({
    invoiceNumber: invoice?.invoiceNumber || 'INV-' + String(Date.now()).slice(-6),
    clientId: invoice?.clientId || '',
    clientName: invoice?.clientName || '',
    issueDate: invoice?.issueDate || new Date().toISOString().split('T')[0],
    dueDate: invoice?.dueDate || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    items: invoice?.items || [{ id: '1', description: '', quantity: 1, rate: 0, amount: 0 }],
    gstRate: invoice?.gstRate || 18,
    notes: invoice?.notes || '',
    status: invoice?.status || 'draft',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'gstRate' ? parseFloat(value) : value,
    }));
  };

  const handleClientChange = (clientId: string) => {
    const client = clients.find(c => c.id === clientId);
    setFormData(prev => ({
      ...prev,
      clientId,
      clientName: client?.name || '',
    }));
  };

  const handleItemChange = (index: number, field: keyof InvoiceItem, value: string | number) => {
    const newItems = [...formData.items];
    const item = newItems[index];

    if (field === 'quantity' || field === 'rate') {
      const quantity = field === 'quantity' ? parseFloat(value as string) : item.quantity;
      const rate = field === 'rate' ? parseFloat(value as string) : item.rate;
      item.amount = quantity * rate;
    }

    (item[field] as any) = field === 'description' ? value : parseFloat(value as string);
    setFormData(prev => ({ ...prev, items: newItems }));
  };

  const addItem = () => {
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, {
        id: Date.now().toString(),
        description: '',
        quantity: 1,
        rate: 0,
        amount: 0,
      }],
    }));
  };

  const removeItem = (index: number) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index),
    }));
  };

  const calculateTotals = () => {
    const subtotal = formData.items.reduce((sum, item) => sum + item.amount, 0);
    const gstAmount = subtotal * (formData.gstRate / 100);
    const total = subtotal + gstAmount;
    return { subtotal, gstAmount, total };
  };

  const { subtotal, gstAmount, total } = calculateTotals();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    const newErrors: Record<string, string> = {};
    if (!formData.invoiceNumber) newErrors.invoiceNumber = 'Invoice number is required';
    if (!formData.clientName) newErrors.clientName = 'Client is required';
    if (formData.items.length === 0) newErrors.items = 'At least one item is required';
    if (formData.items.some(item => !item.description || item.amount === 0)) {
      newErrors.items = 'All items must have a description and amount';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit({
      invoiceNumber: formData.invoiceNumber,
      clientId: formData.clientId,
      clientName: formData.clientName,
      issueDate: formData.issueDate,
      dueDate: formData.dueDate,
      status: formData.status as any,
      items: formData.items,
      subtotal,
      gstRate: formData.gstRate,
      gstAmount,
      total,
      notes: formData.notes,
    });
  };

  return (
    <form
    onSubmit={handleSubmit}
    className="space-y-4 md:space-y-6"
  >
      {/* Header Section */}
      <Card className="rounded-xl border border-border/60 p-3 md:p-6 shadow-sm bg-card">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6">          <div>
            <label className="block text-[11px] md:text-sm font-semibold text-muted-foreground mb-1 uppercase tracking-wide">
              Invoice Number
            </label>
            <Input
              type="text"
              name="invoiceNumber"
              value={formData.invoiceNumber}
              onChange={handleInputChange}
              required
              className="h-9 md:h-10 text-[13px] md:text-sm rounded-lg"

            />
            {errors.invoiceNumber && (
              <p className="text-destructive text-sm mt-1">{errors.invoiceNumber}</p>
            )}
          </div>

          <div>
            <label className="block text-[11px] md:text-sm font-semibold text-muted-foreground mb-1 uppercase tracking-wide">
              Select Client
            </label>
            <select
              value={formData.clientId}
              onChange={(e) => handleClientChange(e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-md bg-card text-foreground"
            >
              <option value="">Choose a client...</option>
              {clients.map(client => (
                <option key={client.id} value={client.id}>
                  {client.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <div>
            <label className="block text-[11px] md:text-sm font-semibold text-muted-foreground mb-1 uppercase tracking-wide">
              Issue Date
            </label>
            <Input
              type="date"
              name="issueDate"
              value={formData.issueDate}
              onChange={handleInputChange}
              required
              className="h-9 md:h-10 text-[13px] md:text-sm rounded-lg"

            />
          </div>

          <div>
            <label className="block text-[11px] md:text-sm font-semibold text-muted-foreground mb-1 uppercase tracking-wide">
              Due Date
            </label>
            <Input
              type="date"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleInputChange}
              required
              className="h-9 md:h-10 text-[13px] md:text-sm rounded-lg"

            />
          </div>
        </div>
      </Card>

      {/* Items Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Items</h3>
          <Button
  type="button"
  onClick={addItem}
  variant="outline"
  size="sm"
  className="h-8 text-[11px] rounded-lg"
>
            <Plus size={16} className="mr-2" />
            Add Item
          </Button>
        </div>

        <div className="space-y-3">
          {formData.items.map((item, idx) => (
           <Card
           key={item.id}
           className="rounded-xl border border-border/60 p-3 shadow-sm bg-card"
         >
             <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                <div className="md:col-span-2">
                  <label className="block text-[10px] uppercase tracking-wide font-semibold text-muted-foreground mb-1">
                    Description
                  </label>
                  <Input
                    type="text"
                    value={item.description}
                    onChange={(e) => handleItemChange(idx, 'description', e.target.value)}
                    placeholder="e.g., Web Development"
                    required
                    className="h-9 md:h-10 text-[13px] md:text-sm rounded-lg"

                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wide font-semibold text-muted-foreground mb-1">
                    Qty
                  </label>
                  <Input
                    type="number"
                    value={item.quantity}
                    onChange={(e) => handleItemChange(idx, 'quantity', e.target.value)}
                    placeholder="1"
                    required
                    className="h-9 md:h-10 text-[13px] md:text-sm rounded-lg"

                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wide font-semibold text-muted-foreground mb-1">
                    Rate
                  </label>
                  <Input
                    type="number"
                    value={item.rate}
                    onChange={(e) => handleItemChange(idx, 'rate', e.target.value)}
                    placeholder="0"
                    required
                    className="h-9 md:h-10 text-[13px] md:text-sm rounded-lg"

                  />
                </div>

                <div className="flex items-end gap-2">
                  <div className="flex-1">
                    <label className="block text-[10px] uppercase tracking-wide font-semibold text-muted-foreground mb-1">
                      Amount
                    </label>
                    <Input
                      type="number"
                      value={item.amount}
                      disabled
                      className="h-9 md:h-10 text-[13px] md:text-sm rounded-lg"
                      />
                  </div>
                  <Button
                    type="button"
                    onClick={() => removeItem(idx)}
                    variant="ghost"
                    size="sm"
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {errors.items && (
          <p className="text-destructive text-sm mt-2">{errors.items}</p>
        )}
      </div>

      {/* Totals Section */}
      <Card className="p-6 bg-primary/5">
      <div className="flex justify-end">
      <div className="w-full md:max-w-sm space-y-2">
      <div className="flex justify-between text-[12px] md:text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-medium text-foreground">₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-3 text-sm">
              <span className="text-muted-foreground">GST ({formData.gstRate}%)</span>
              <span className="font-medium text-foreground">₹{gstAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between border-t border-border pt-2">
              <span className="font-semibold text-foreground">Total</span>
              <span className="text-base md:text-lg font-bold text-primary">₹{total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Notes Section */}
      <Card className="rounded-xl border border-border/60 p-3 md:p-6 shadow-sm bg-card">
        <label className="block text-[11px] md:text-sm font-semibold text-muted-foreground mb-1 uppercase tracking-wide">
          Notes (Optional)
        </label>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleInputChange}
          placeholder="Add any additional notes for the client..."
          className="w-full rounded-xl border border-border bg-background px-3 py-2 text-[13px] md:text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          rows={4}
        />
      </Card>

      {/* Submit Button */}
      <div className="flex gap-4">
      <Button
  type="submit"
  disabled={isLoading}
  className="h-9 md:h-10 px-5 rounded-xl text-[13px] md:text-sm font-semibold bg-primary hover:bg-primary/90"
>
          {isLoading ? 'Saving...' : 'Save Invoice'}
        </Button>
      </div>
    </form>
  );
}
