export type UserRole = 'Administrator' | 'Sales' | 'Analyst' | 'Service' | 'Manager';

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  role: UserRole;
  lastLogin: Date;
}

export type ClientStatus = 'Prospect' | 'Negotiation' | 'Closed-Won' | 'Closed-Lost';

export interface Client {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  status: ClientStatus;
  createdAt: Date;
  owner: User;
}

export interface Campaign {
  id: string;
  name: string;
  startDate: Date;
  endDate: Date;
  budget: number;
  leads: number;
  conversionRate: number;
}

export interface Sale {
  id: string;
  client: Client;
  amount: number;
  closedDate: Date;
  salesperson: User;
}

export interface RecentActivity {
  id: string;
  user: User;
  action: string;
  target: string;
  timestamp: Date;
}
