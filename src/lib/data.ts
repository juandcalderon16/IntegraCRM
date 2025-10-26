import type { User, Client, Campaign, Sale, RecentActivity, UserRole, ClientStatus } from './types';

const userRoles: UserRole[] = ['Administrator', 'Sales', 'Analyst', 'Service', 'Manager'];
const clientStatuses: ClientStatus[] = ['Prospect', 'Negotiation', 'Closed-Won', 'Closed-Lost'];

// Helper functions to get random elements
const getRandom = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const getRandomDate = (start: Date, end: Date): Date => new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));

// Mock Users
export const users: User[] = Array.from({ length: 10 }, (_, i) => ({
  id: `user_${i + 1}`,
  name: `User ${i + 1}`,
  email: `user${i + 1}@integracrm.com`,
  avatarUrl: `https://i.pravatar.cc/40?u=user${i + 1}`,
  role: getRandom(userRoles),
  lastLogin: getRandomDate(new Date(2023, 0, 1), new Date()),
}));

// Mock Clients
export const clients: Client[] = Array.from({ length: 50 }, (_, i) => ({
  id: `client_${i + 1}`,
  name: `Client ${i + 1}`,
  company: `Company ${String.fromCharCode(65 + (i % 26))}`,
  email: `client${i + 1}@company.com`,
  phone: `+1-555-01${String(i).padStart(2, '0')}`,
  status: getRandom(clientStatuses),
  createdAt: getRandomDate(new Date(2022, 0, 1), new Date()),
  owner: getRandom(users.filter(u => u.role === 'Sales')),
}));

// Mock Campaigns
export const campaigns: Campaign[] = Array.from({ length: 8 }, (_, i) => {
  const leads = Math.floor(Math.random() * 500) + 50;
  const conversions = Math.floor(Math.random() * leads);
  return {
    id: `camp_${i + 1}`,
    name: `Q${(i % 4) + 1} 202${3 + Math.floor(i / 4)} Marketing Push`,
    startDate: new Date(2023 + Math.floor(i / 4), (i % 4) * 3, 1),
    endDate: new Date(2023 + Math.floor(i / 4), (i % 4) * 3 + 2, 28),
    budget: Math.floor(Math.random() * 10000) + 5000,
    leads,
    conversionRate: parseFloat((conversions / leads).toFixed(2)),
  };
});

// Mock Sales
export const sales: Sale[] = clients
  .filter(c => c.status === 'Closed-Won')
  .map((client, i) => ({
    id: `sale_${i + 1}`,
    client,
    amount: Math.floor(Math.random() * 5000) + 1000,
    closedDate: getRandomDate(client.createdAt, new Date()),
    salesperson: client.owner,
  }));

// Mock Recent Activities
export const recentActivities: RecentActivity[] = Array.from({ length: 5 }, (_, i) => {
    const user = getRandom(users);
    const client = getRandom(clients);
    const actions = [
        { action: 'updated client', target: client.name },
        { action: 'added a new client', target: client.name },
        { action: 'changed status of', target: `${client.name} to ${client.status}` },
        { action: 'closed a deal with', target: client.name },
        { action: 'sent a follow-up to', target: client.name },
    ];
    const randomAction = getRandom(actions);

    return {
        id: `activity_${i}`,
        user,
        action: randomAction.action,
        target: randomAction.target,
        timestamp: getRandomDate(new Date(2024, 0, 1), new Date()),
    };
});
