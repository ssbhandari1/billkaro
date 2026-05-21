'use client';

import { useRouter } from 'next/navigation';
import { useData, Client } from '@/lib/data-context';
import { ClientForm } from '@/components/client-form';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';

export default function EditClientPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { getClientById, updateClient } = useData();
  const client = getClientById(params.id);

  if (!client) {
    return (
      <div className="p-8">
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

  const handleSubmit = (updatedClient: Omit<Client, 'id'>) => {
    updateClient(client.id, updatedClient);
    router.push('/clients');
  };

  return (
    <div className="p-8 max-w-2xl mx-auto space-y-6">
      <div>
        <Button onClick={() => router.back()} variant="ghost" className="mb-4">
          <ArrowLeft size={16} className="mr-2" />
          Back
        </Button>
        <h1 className="text-3xl font-bold text-foreground">Edit Client</h1>
        <p className="text-muted-foreground">Update client information</p>
      </div>

      <ClientForm client={client} onSubmit={handleSubmit} />
    </div>
  );
}
