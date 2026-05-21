'use client';

import { useRouter } from 'next/navigation';
import { useData, Invoice } from '@/lib/data-context';
import { InvoiceForm } from '@/components/invoice-form';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';

export default function EditInvoicePage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { getInvoiceById, updateInvoice } = useData();
  const invoice = getInvoiceById(params.id);

  if (!invoice) {
    return (
      <div className="p-8">
        <Button onClick={() => router.back()} variant="ghost" className="mb-4">
          <ArrowLeft size={16} className="mr-2" />
          Back
        </Button>
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">Invoice not found</p>
        </Card>
      </div>
    );
  }

  const handleSubmit = (updatedInvoice: Omit<Invoice, 'id'>) => {
    updateInvoice(invoice.id, updatedInvoice);
    router.push(`/invoices/${invoice.id}`);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-6">
      <div>
        <Button onClick={() => router.back()} variant="ghost" className="mb-4">
          <ArrowLeft size={16} className="mr-2" />
          Back
        </Button>
        <h1 className="text-3xl font-bold text-foreground">Edit Invoice</h1>
        <p className="text-muted-foreground">Update invoice details</p>
      </div>

      <InvoiceForm invoice={invoice} onSubmit={handleSubmit} />
    </div>
  );
}
