'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Invoice {
  id: string;
  invoiceNumber: string;
  clientId: string;
  clientName: string;
  issueDate: string;
  dueDate: string;
  status: 'draft' | 'sent' | 'paid' | 'overdue';
  items: InvoiceItem[];
  subtotal: number;
  gstRate: number;
  gstAmount: number;
  total: number;
  notes?: string;
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
  amount: number;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone?: string;
  gstNumber?: string;
  address?: string;
  city?: string;
  state?: string;
  pinCode?: string;
}

interface DataContextType {
  invoices: Invoice[];
  clients: Client[];
  createInvoice: (invoice: Omit<Invoice, 'id'>) => string;
  updateInvoice: (id: string, invoice: Partial<Invoice>) => void;
  deleteInvoice: (id: string) => void;
  addClient: (client: Omit<Client, 'id'>) => string;
  updateClient: (id: string, client: Partial<Client>) => void;
  deleteClient: (id: string) => void;
  getInvoiceById: (id: string) => Invoice | undefined;
  getClientById: (id: string) => Client | undefined;
}


const DataContext = createContext<DataContextType | undefined>(undefined);

const MOCK_INVOICES: Invoice[] = [
  {
    id: '1',
    invoiceNumber: 'INV-001',
    clientId: '1',
    clientName: 'Acme Corp',
    issueDate: '2024-05-15',
    dueDate: '2024-06-15',
    status: 'paid',
    items: [
      { id: '1', description: 'Web Development Services', quantity: 40, rate: 5000, amount: 200000 },
      { id: '2', description: 'UI/UX Design', quantity: 20, rate: 3000, amount: 60000 },
    ],
    subtotal: 260000,
    gstRate: 18,
    gstAmount: 46800,
    total: 306800,
  },
  {
    id: '2',
    invoiceNumber: 'INV-002',
    clientId: '2',
    clientName: 'Tech Startup Inc',
    issueDate: '2024-05-10',
    dueDate: '2024-06-10',
    status: 'sent',
    items: [
      { id: '1', description: 'Mobile App Development', quantity: 60, rate: 4000, amount: 240000 },
    ],
    subtotal: 240000,
    gstRate: 18,
    gstAmount: 43200,
    total: 283200,
  },
];

const MOCK_CLIENTS: Client[] = [
  {
    id: '1',
    name: 'Acme Corp',
    email: 'contact@acmecorp.com',
    phone: '+91-9876543210',
    gstNumber: '27AABCT1234F1Z0',
    address: '123 Business Park',
    city: 'Bangalore',
    state: 'Karnataka',
    pinCode: '560001',
  },
  {
    id: '2',
    name: 'Tech Startup Inc',
    email: 'hello@techstartup.com',
    phone: '+91-8765432100',
    gstNumber: '27AABCS5678F1Z0',
    address: '456 Innovation Hub',
    city: 'Bangalore',
    state: 'Karnataka',
    pinCode: '560034',
  },
];

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [clients, setClients] = useState<Client[]>([]);

  // Initialize from localStorage
  useEffect(() => {
    const storedInvoices = localStorage.getItem('billkaro_invoices');
    const storedClients = localStorage.getItem('billkaro_clients');

    if (storedInvoices) {
      try {
        setInvoices(JSON.parse(storedInvoices));
      } catch {
        setInvoices(MOCK_INVOICES);
      }
    } else {
      setInvoices(MOCK_INVOICES);
    }

    if (storedClients) {
      try {
        setClients(JSON.parse(storedClients));
      } catch {
        setClients(MOCK_CLIENTS);
      }
    } else {
      setClients(MOCK_CLIENTS);
    }
  }, []);

  // Persist to localStorage whenever data changes
  useEffect(() => {
    if (invoices.length > 0) {
      localStorage.setItem('billkaro_invoices', JSON.stringify(invoices));
    }
  }, [invoices]);

  useEffect(() => {
    if (clients.length > 0) {
      localStorage.setItem('billkaro_clients', JSON.stringify(clients));
    }
  }, [clients]);

  const createInvoice = (invoice: Omit<Invoice, 'id'>) => {
    const id = Date.now().toString();
    const newInvoice = { ...invoice, id };
    setInvoices([...invoices, newInvoice]);
    return id;
  };

  const updateInvoice = (id: string, updates: Partial<Invoice>) => {
    setInvoices(invoices.map(inv => (inv.id === id ? { ...inv, ...updates } : inv)));
  };

  const deleteInvoice = (id: string) => {
    setInvoices(invoices.filter(inv => inv.id !== id));
  };

  const addClient = (client: Omit<Client, 'id'>) => {
    const id = Date.now().toString();
    const newClient = { ...client, id };
    setClients([...clients, newClient]);
    return id;
  };

  const updateClient = (id: string, updates: Partial<Client>) => {
    setClients(clients.map(c => (c.id === id ? { ...c, ...updates } : c)));
  };

  const deleteClient = (id: string) => {
    setClients(clients.filter(c => c.id !== id));
  };

  const getInvoiceById = (id: string) => invoices.find(inv => inv.id === id);
  const getClientById = (id: string) => clients.find(c => c.id === id);

  return (
    <DataContext.Provider
      value={{
        invoices,
        clients,
        createInvoice,
        updateInvoice,
        deleteInvoice,
        addClient,
        updateClient,
        deleteClient,
        getInvoiceById,
        getClientById,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within DataProvider');
  }
  return context;
}
