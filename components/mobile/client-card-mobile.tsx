'use client';

import Link from 'next/link';
import { ChevronRight, Phone, Mail } from 'lucide-react';

interface ClientCardMobileProps {
  id: string;
  name: string;
  email: string;
  phone: string;
}

export function ClientCardMobile({
  id,
  name,
  email,
  phone,
}: ClientCardMobileProps) {
  return (
    <Link href={`/clients/${id}`}>
      <div className="bg-card mb-3 rounded-lg p-4 flex items-center justify-between border border-border hover:border-primary/50 transition-colors">
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm mb-2">{name}</p>
          <div className="space-y-1">
            {email && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Mail className="h-3 w-3 flex-shrink-0" />
                <span className="truncate">{email}</span>
              </div>
            )}
            {phone && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Phone className="h-3 w-3 flex-shrink-0" />
                <span>{phone}</span>
              </div>
            )}
          </div>
        </div>
        <ChevronRight className="h-4 w-4 text-muted-foreground flex-shrink-0 ml-4" />
      </div>
    </Link>
  );
}
