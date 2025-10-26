'use client';

import { DollarSign, Users, Briefcase, Target } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { SalesChart } from "@/components/dashboard/SalesChart";
import { CampaignLeadsChart } from "@/components/dashboard/CampaignLeadsChart";
import { useFirestore, useCollection } from "@/firebase";
import { collection } from "firebase/firestore";
import type { Sale, Client, Campaign } from "@/lib/types";
import { useMemoFirebase } from "@/firebase/provider";

export default function DashboardPage() {
  const firestore = useFirestore();

  const salesCollectionRef = useMemoFirebase(() => firestore ? collection(firestore, 'sales') : null, [firestore]);
  const clientsCollectionRef = useMemoFirebase(() => firestore ? collection(firestore, 'clients') : null, [firestore]);
  const campaignsCollectionRef = useMemoFirebase(() => firestore ? collection(firestore, 'campaigns') : null, [firestore]);

  const { data: sales } = useCollection<Sale>(salesCollectionRef);
  const { data: clients } = useCollection<Client>(clientsCollectionRef);
  const { data: campaigns } = useCollection<Campaign>(campaignsCollectionRef);

  const totalRevenue = sales?.reduce((sum, sale) => sum + sale.amount, 0) || 0;
  const openOpportunities = clients?.filter(c => c.status === 'Prospect' || c.status === 'Negotiation').length || 0;
  const totalClients = clients?.filter(c => c.status === 'Closed-Won').length || 0;
  const totalLeads = campaigns?.reduce((sum, campaign) => sum + campaign.leads, 0) || 0;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Revenue"
          value={`$${(totalRevenue / 1000).toFixed(1)}k`}
          icon={DollarSign}
          description="-- from last month"
        />
        <StatCard
          title="Clients"
          value={`${totalClients}`}
          icon={Users}
          description="-- from last month"
        />
        <StatCard
          title="Open Opportunities"
          value={`${openOpportunities}`}
          icon={Briefcase}
          description="-- from last month"
        />
        <StatCard
          title="Total Leads"
          value={`${totalLeads}`}
          icon={Target}
          description="-- from last month"
        />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <SalesChart salesData={sales} />
        <CampaignLeadsChart campaignData={campaigns} />
      </div>
      <div>
        {/* <RecentActivity /> */}
      </div>
    </div>
  );
}
