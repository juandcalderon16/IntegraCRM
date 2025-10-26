'use client';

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
import type { Campaign } from "@/lib/types";
import { format } from "date-fns";
import { CampaignAnalysis } from "@/components/campaigns/CampaignAnalysis";
import { Progress } from "@/components/ui/progress";
import { useFirestore, useCollection } from "@/firebase";
import { collection } from "firebase/firestore";
import { Loader2 } from "lucide-react";
import { useMemoFirebase } from "@/firebase/provider";


export default function CampaignsPage() {
  const firestore = useFirestore();
  const campaignsCollectionRef = useMemoFirebase(() => firestore ? collection(firestore, 'campaigns') : null, [firestore]);
  const { data: campaigns, isLoading } = useCollection<Campaign>(campaignsCollectionRef);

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
          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : (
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
              {campaigns?.map((campaign) => (
                <TableRow key={campaign.id}>
                  <TableCell>
                    <div className="font-medium">{campaign.name}</div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    {format(new Date(campaign.startDate), "LLL d")} -{" "}
                    {format(new Date(campaign.endDate), "LLL d, yyyy")}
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
          )}
        </CardContent>
      </Card>
    </div>
  );
}
