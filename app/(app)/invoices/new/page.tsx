'use client';

import { useRouter } from 'next/navigation';
import { useData, Invoice } from '@/lib/data-context';
import { InvoiceForm } from '@/components/invoice-form';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function NewInvoicePage() {
  const router = useRouter();
  const { createInvoice } = useData();

  const handleSubmit = (invoice: Omit<Invoice, 'id'>) => {
    const id = createInvoice(invoice);
    router.push(`/invoices/${id}`);
  };

  return (
    <div className="max-w-4xl mx-auto py-3 px-4 md:p-8 space-y-4 md:space-y-6">
      <div className="space-y-2">
        <Button
          onClick={() => router.back()}
          variant="ghost"
          size="sm"
          className="h-8 px-2 text-[12px] mb-1"
        >
          <ArrowLeft size={16} className="mr-2" />
          Back
        </Button>
        <h1 className="text-xl md:text-3xl font-bold tracking-tight text-foreground">Create New Invoice</h1>
        <p className="text-[12px] md:text-sm text-muted-foreground">Fill in the details below to create a new invoice</p>
      </div>

      <InvoiceForm onSubmit={handleSubmit} />
    </div>
  );
}
