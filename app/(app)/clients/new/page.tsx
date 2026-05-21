'use client';

import { useRouter } from 'next/navigation';
import { useData, Client } from '@/lib/data-context';
import { ClientForm } from '@/components/client-form';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function NewClientPage() {
  const router = useRouter();
  const { addClient } = useData();

  const handleSubmit = (client: Omit<Client, 'id'>) => {
    addClient(client);
    router.push('/clients');
  };

  return (
    <div className="max-w-2xl mx-auto px-3 py-3 md:p-8 space-y-4 md:space-y-6">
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
        <h1 className="text-xl md:text-3xl font-bold tracking-tight text-foreground">Add New Client</h1>
        <p className="text-[12px] md:text-sm text-muted-foreground">Enter the client information below</p>
      </div>

      <ClientForm onSubmit={handleSubmit} />
    </div>
  );
}
