'use client';

import { useParams, useRouter } from 'next/navigation';
import { useData } from '@/lib/data-context';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { ArrowLeft, Edit2, Trash2, Mail, Phone, MapPin, FileText } from 'lucide-react';

export default function ClientDetailPage() {
  const router = useRouter();
  const params = useParams();

  const { getClientById, deleteClient, invoices } = useData();

  const client = getClientById(params.id as string);

  if (!client) {
    return (
      <div className="p-4">
        <Button onClick={() => router.back()} variant="ghost" className="mb-4">
          <ArrowLeft size={16} className="mr-2" />
          Back
        </Button>
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">Client not found</p>
        </Card>
      </div>
    );
  }

  const clientInvoices = invoices.filter(inv => inv.clientId === client.id);
  const totalInvoiced = clientInvoices.reduce((sum, inv) => sum + inv.total, 0);
  const paidAmount = clientInvoices
    .filter(inv => inv.status === 'paid')
    .reduce((sum, inv) => sum + inv.total, 0);

  const handleDelete = () => {
    if (confirm(`Delete ${client.name}?`)) {
      deleteClient(client.id);
      router.push('/clients');
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="max-w-5xl mx-auto px-3 py-3 md:p-8 space-y-4 md:space-y-6">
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
        <div className="flex items-center gap-2">
          <Link href={`/clients/${client.id}/edit`}>
            <Button
              variant="outline"
              size="sm"
              className="h-8 rounded-xl text-[11px] border-border/60"
            >
              <Edit2 size={16} className="mr-2" />
              Edit
            </Button>
          </Link>
          <Button
            variant="outline"
            size="sm"
            onClick={handleDelete}
            className="h-8 rounded-xl text-[11px] border-red-500/20 text-red-500 hover:bg-red-500/10"          >
            <Trash2 size={16} className="mr-2" />
            Delete
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-4 md:space-y-6">
          {/* Client Card */}
          <Card className="rounded-3xl border border-border/60 bg-card p-5 md:p-8 shadow-sm overflow-hidden">
            <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
              <span className="text-lg font-bold text-primary">
                {client.name.charAt(0)}
              </span>
            </div>
            <h1 className="text-[22px] md:text-3xl font-bold tracking-tight text-foreground">{client.name}</h1>

            {/* Contact Information */}
            <div className="mt-5 space-y-3 pb-5 border-b border-border/60">
              {client.email && (
                <a href={`mailto:${client.email}`} className="flex items-center gap-3 rounded-xl bg-muted/40 px-3 py-2.5 hover:bg-muted/60 transition-all">
                  <Mail size={18} className="text-muted-foreground" />
                  <span className="text-[13px] font-medium">
                    {client.email}
                  </span>
                </a>
              )}

              {client.phone && (
                <a href={`tel:${client.phone}`} className="flex items-center gap-3 rounded-xl bg-muted/40 px-3 py-2.5 hover:bg-muted/60 transition-all">
                  <Phone size={18} className="text-muted-foreground" />
                  <span>{client.phone}</span>
                </a>
              )}
            </div>

            {/* Address */}
            {client.address && (
              <div className="mt-5 pb-5 border-b border-border/60">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-muted-foreground flex-shrink-0" />
                  <div>
                    <p className="text-foreground">{client.address}</p>
                    <p className="text-muted-foreground text-sm">
                      {client.city}
                      {client.state && `, ${client.state}`}
                      {client.pinCode && ` ${client.pinCode}`}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Tax Information */}
            {client.gstNumber && (
              <div className="mt-6">
                <p className="text-[11px] uppercase tracking-[0.15em] font-bold text-muted-foreground mb-2">
                  GST Number
                </p>
                <p className="font-mono text-[13px] tracking-wide bg-muted/40 inline-flex px-3 py-2 rounded-xl">{client.gstNumber}</p>
              </div>
            )}
          </Card>

          {/* Invoices */}
          {clientInvoices.length > 0 && (
            <div>
              <h2 className="text-[16px] md:text-2xl font-bold tracking-tight text-foreground mb-3">Invoices</h2>
              <div className="space-y-3">
                {clientInvoices.map(invoice => (
                  <Link key={invoice.id} href={`/invoices/${invoice.id}`}>
                    <Card className="rounded-2xl border border-border/60 bg-card p-4 hover:border-primary/30 hover:bg-muted/20 transition-all shadow-sm">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-[13px] font-semibold text-foreground">
                            {invoice.invoiceNumber}
                          </p>
                          <p className="text-[11px] text-muted-foreground mt-1">
                            {new Date(invoice?.issueDate)?.toLocaleDateString('en-IN', {
                              // day: 'short',
                              month: 'short',
                              year: 'numeric',
                            })}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-[13px] font-semibold text-foreground">
                            {formatCurrency(invoice.total)}
                          </p>
                          <Badge className={`mt-1 ${invoice.status === 'paid'
                              ? 'bg-accent text-accent-foreground'
                              : invoice.status === 'sent'
                                ? 'bg-primary/20 text-primary'
                                : 'bg-muted text-muted-foreground'
                            }`}>
                            {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                          </Badge>
                        </div>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-3">
          <Link href={`/invoices/new`}>
            <Button className="w-full h-11 rounded-2xl text-[13px] font-semibold bg-primary hover:bg-primary/90 shadow-sm">
              <FileText size={16} className="mr-2" />
              Create Invoice
            </Button>
          </Link>

          {/* Statistics */}
          <Card className="rounded-3xl mt-3 border border-border/60 bg-card p-4 shadow-sm">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-muted/30 p-3">
                <p className="text-[10px] uppercase tracking-wide text-muted-foreground font-semibold">
                  Total Invoices
                </p>
                <p className="text-lg font-bold mt-1">
                  {clientInvoices.length}
                </p>
              </div>

              <div className="rounded-2xl bg-primary/5 p-3">
                <p className="text-[10px] uppercase tracking-wide text-muted-foreground font-semibold">
                  Total Amount
                </p>
                <p className="text-lg font-bold text-primary mt-1">
                  {formatCurrency(totalInvoiced)}
                </p>
              </div>

              <div className="rounded-2xl bg-green-500/5 p-3">
                <p className="text-[10px] uppercase tracking-wide text-muted-foreground font-semibold">
                  Paid
                </p>
                <p className="text-lg font-bold text-green-600 mt-1">
                  {formatCurrency(paidAmount)}
                </p>
              </div>

              <div className="rounded-2xl bg-red-500/5 p-3">
                <p className="text-[10px] uppercase tracking-wide text-muted-foreground font-semibold">
                  Pending
                </p>
                <p className="text-lg font-bold text-red-500 mt-1">
                  {formatCurrency(totalInvoiced - paidAmount)}
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
