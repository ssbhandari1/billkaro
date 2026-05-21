'use client';

import { useState } from 'react';
import { useData } from '@/lib/data-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ClientCardMobile } from '@/components/mobile/client-card-mobile';
import Link from 'next/link';
import { Search, X } from 'lucide-react';

export default function ClientsPage() {
  const { clients, deleteClient } = useData();
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = clients.filter(client =>
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full">
      {/* Sticky Search */}
      <div className="sticky top-0 bg-background border-b border-border px-4 py-3 z-10">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search clients..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 h-9 text-sm"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <X className="h-4 w-4 text-muted-foreground" />
            </button>
          )}
        </div>
      </div>

      {/* Clients List */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2">
        {filtered.length > 0 ? (
          <>
            {filtered.map(client => (
              <ClientCardMobile
                key={client.id}
                id={client.id}
                name={client.name}
                email={client.email}
                phone={client.phone}
              />
            ))}
            <div className="h-2" />
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <p className="text-muted-foreground text-sm mb-2">
              {searchTerm ? 'No clients match your search' : 'No clients yet'}
            </p>
            {!searchTerm && (
              <Link href="/clients/new">
                <Button size="sm">Add Client</Button>
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
