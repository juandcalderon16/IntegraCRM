import { Timestamp } from "firebase/firestore";

export type UserRole = 'Administrator' | 'Sales' | 'Analyst' | 'Service' | 'Manager';

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  roleId: string;
}

export type ClientStatus = 'Prospect' | 'Negotiation' | 'Closed-Won' | 'Closed-Lost';

export interface Client {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  status: ClientStatus;
  createdAt: string; // Storing as ISO string
  ownerId: string;
}

export interface Campaign {
  id: string;
  name: string;
  startDate: string; // Storing as ISO string
  endDate: string; // Storing as ISO string
  budget: number;
  leads: number;
  conversionRate: number;
}

export interface Sale {
  id: string;
  clientId: string;
  amount: number;
  closedDate: string; // Storing as ISO string
  salespersonId: string;
}

export interface RecentActivity {
  id: string;
  userId: string;
  action: string;
  target: string;
  timestamp: Timestamp;
}
