import { DollarSign, Users, Briefcase, Target } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { SalesChart } from "@/components/dashboard/SalesChart";
import { CampaignLeadsChart } from "@/components/dashboard/CampaignLeadsChart";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { sales, clients, campaigns } from "@/lib/data";

export default function DashboardPage() {
  const totalRevenue = sales.reduce((sum, sale) => sum + sale.amount, 0);
  const openOpportunities = clients.filter(c => c.status === 'Negotiation' || c.status === 'Prospect').length;
  const totalClients = clients.length;
  const totalLeads = campaigns.reduce((sum, camp) => sum + camp.leads, 0);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Revenue"
          value={`$${(totalRevenue / 1000).toFixed(1)}k`}
          icon={DollarSign}
          description="+20.1% from last month"
        />
        <StatCard
          title="Clients"
          value={`+${totalClients}`}
          icon={Users}
          description="+180.1% from last month"
        />
        <StatCard
          title="Open Opportunities"
          value={`${openOpportunities}`}
          icon={Briefcase}
          description="+19% from last month"
        />
        <StatCard
          title="Total Leads"
          value={`+${totalLeads}`}
          icon={Target}
          description="+2 from last month"
        />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <SalesChart />
        <CampaignLeadsChart />
      </div>
      <div>
        <RecentActivity />
      </div>
    </div>
  );
}
