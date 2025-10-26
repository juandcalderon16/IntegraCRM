import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { campaigns } from "@/lib/data";
import { format } from "date-fns";
import { CampaignAnalysis } from "@/components/campaigns/CampaignAnalysis";
import { Progress } from "@/components/ui/progress";

export default function CampaignsPage() {
  return (
    <div className="space-y-8">
      <CampaignAnalysis />

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Campaign Performance</CardTitle>
          <CardDescription>
            An overview of your past and current marketing campaigns.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Campaign</TableHead>
                <TableHead className="hidden sm:table-cell">Duration</TableHead>
                <TableHead className="text-right">Budget</TableHead>
                <TableHead className="text-right">Leads</TableHead>
                <TableHead className="text-right">Conversion Rate</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {campaigns.map((campaign) => (
                <TableRow key={campaign.id}>
                  <TableCell>
                    <div className="font-medium">{campaign.name}</div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    {format(campaign.startDate, "LLL d")} -{" "}
                    {format(campaign.endDate, "LLL d, yyyy")}
                  </TableCell>
                  <TableCell className="text-right">
                    ${campaign.budget.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right">
                    {campaign.leads.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <span>{(campaign.conversionRate * 100).toFixed(0)}%</span>
                       <Progress value={campaign.conversionRate * 100} className="w-20 h-2" />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
