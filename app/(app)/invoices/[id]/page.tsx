'use client';

import { useState } from 'react';
import { useData } from '@/lib/data-context';
import { useAuth } from '@/lib/auth-context';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Download, Edit2, Trash2, Mail, Check } from 'lucide-react';

export default function InvoiceDetailPage() {
  const router = useRouter();
  const params = useParams();
  const { getInvoiceById, updateInvoice, deleteInvoice } = useData();
  const { user } = useAuth();
  const invoice = getInvoiceById(params.id as string);

  const [isDeleting, setIsDeleting] = useState(false);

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

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this invoice?')) {
      deleteInvoice(invoice.id);
      router.push('/invoices');
    }
  };

  const handleMarkAsPaid = () => {
    updateInvoice(invoice.id, { status: 'paid' });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-accent text-accent-foreground';
      case 'sent':
        return 'bg-primary/20 text-primary';
      case 'draft':
        return 'bg-muted text-muted-foreground';
      case 'overdue':
        return 'bg-destructive/20 text-destructive';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-3 py-3 md:p-8 space-y-4 md:space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <Button
          onClick={() => router.back()}
          variant="ghost"
          size="sm"
          className="h-8 px-2 text-[12px]"
        >
          <ArrowLeft size={16} className="mr-2" />
          Back
        </Button>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="h-8 rounded-xl text-[11px] border-border/60">
            <Download size={16} className="mr-2" />
            PDF
          </Button>
          <Link href={`/invoices/${invoice.id}/edit`}>
            <Button variant="outline" size="sm" className="h-8 rounded-xl text-[11px] border-border/60">
              <Edit2 size={16} className="mr-2" />
              Edit
            </Button>
          </Link>
          <Button variant="outline" size="sm" onClick={handleDelete} className="h-8 rounded-xl text-[11px] border-red-500/20 text-red-500 hover:bg-red-500/10"
          >
            <Trash2 size={16} className="mr-2" />
            Delete
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        {/* Invoice Details */}
        <div className="lg:col-span-2 space-y-4 md:space-y-6">
          {/* Invoice Card */}
          <Card className="rounded-3xl border border-border/60 bg-card p-5 md:p-8 shadow-sm overflow-hidden">
            {/* Header with Logo and Company Info */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5 mb-6 pb-6 border-b border-border/60">
              <div>
                <h1 className="text-[22px] md:text-3xl font-bold tracking-tight text-primary">{user?.businessName}</h1>
                <p className="text-[11px] text-muted-foreground mt-2">
                  {user?.gstNumber && `GST: ${user.gstNumber}`}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[28px] md:text-4xl font-bold tracking-tight text-foreground">{invoice.invoiceNumber}</p>
                <Badge className={`${getStatusColor(invoice.status)} mt-2 rounded-full text-[10px] px-3 py-1 font-semibold`}>
                  {invoice.status.toUpperCase()}
                </Badge>
              </div>
            </div>

            {/* Invoice Dates */}
            <div className="grid grid-cols-2 gap-3 md:gap-8 mb-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground font-bold mb-1">
                  Issue Date
                </p>
                <p className="text-[14px] md:text-lg font-semibold text-foreground">
                  {formatDate(invoice.issueDate)}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground font-bold mb-1">
                  Due Date
                </p>
                <p className="text-[14px] md:text-lg font-semibold text-foreground">
                  {formatDate(invoice.dueDate)}
                </p>
              </div>
            </div>

            {/* Bill To */}
            <div className="mb-6 pb-6 border-b border-border/60">
              <div>
                <p className="text-xs uppercase text-muted-foreground font-semibold mb-2">
                  Bill To
                </p>
                <p className="text-[14px] font-semibold text-foreground mt-1">{invoice.clientName}</p>
              </div>
            </div>

            {/* Items Table */}
            <div className="mb-8">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 font-semibold text-foreground">
                      Description
                    </th>
                    <th className="text-right py-3 font-semibold text-foreground">
                      Qty
                    </th>
                    <th className="text-right py-3 font-semibold text-foreground">
                      Rate
                    </th>
                    <th className="text-right py-3 font-semibold text-foreground">
                      Amount
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <div className="space-y-3 mb-6">
                    {invoice.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="rounded-2xl border border-border/60 bg-muted/20 p-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-[13px] font-semibold text-foreground">
                              {item.description}
                            </p>

                            <div className="flex items-center gap-2 mt-2 text-[11px] text-muted-foreground">
                              <span>Qty: {item.quantity}</span>
                              <span>•</span>
                              <span>{formatCurrency(item.rate)}</span>
                            </div>
                          </div>

                          <p className="text-[13px] font-bold text-foreground">
                            {formatCurrency(item.amount)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </tbody>
              </table>
            </div>

            {/* Totals */}
            <div className="flex justify-end mb-6">
              <div className="w-full md:w-80 rounded-2xl bg-muted/20 border border-border/60 p-4 space-y-3">
                <div className="flex justify-between text-[12px]">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium text-foreground">
                    {formatCurrency(invoice.subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-[12px]">
                  <span className="text-muted-foreground">
                    GST ({invoice.gstRate}%)
                  </span>
                  <span className="font-medium text-foreground">
                    {formatCurrency(invoice.gstAmount)}
                  </span>
                </div>
                <div className="flex justify-between text-[15px] md:text-lg font-bold border-t border-border pt-3">
                  <span>Total</span>
                  <span className="text-primary">{formatCurrency(invoice.total)}</span>
                </div>
              </div>
            </div>

            {/* Notes */}
            {invoice.notes && (
              <div className="pt-6 border-t border-border/60">
                <p className="text-xs uppercase text-muted-foreground font-semibold mb-2">
                  Notes
                </p>
                <p className="text-foreground text-sm">{invoice.notes}</p>
              </div>
            )}
          </Card>
        </div>

        {/* Sidebar Actions */}
        <div className="space-y-4">
          {invoice.status !== 'paid' && (
            <Button
              onClick={handleMarkAsPaid}
              className="w-full h-11 rounded-2xl text-[13px] font-semibold shadow-sm"
            >
              <Check size={16} className="mr-2" />
              Mark as Paid
            </Button>
          )}

          <Button variant="outline" className="w-full h-11 rounded-2xl text-[13px] font-semibold shadow-sm">
            <Mail size={16} className="mr-2" />
            Send Invoice
          </Button>

          {/* Summary */}
          <Card className="rounded-3xl border border-border/60 bg-card p-4 shadow-sm">
            <div className="space-y-3">
              <div className="rounded-2xl bg-primary/5 p-4">
                <p className="text-[10px] uppercase tracking-wide text-muted-foreground font-semibold">
                  Amount Due
                </p>

                <p className="text-2xl font-bold text-primary mt-1">
                  {formatCurrency(invoice.total)}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-muted/30 p-3">
                  <p className="text-[10px] uppercase tracking-wide text-muted-foreground font-semibold">
                    Invoice Date
                  </p>

                  <p className="text-[12px] font-semibold mt-1">
                    {formatDate(invoice.issueDate)}
                  </p>
                </div>

                <div className="rounded-2xl bg-muted/30 p-3">
                  <p className="text-[10px] uppercase tracking-wide text-muted-foreground font-semibold">
                    Status
                  </p>

                  <div className="mt-2">
                    <Badge className={getStatusColor(invoice.status)}>
                      {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
