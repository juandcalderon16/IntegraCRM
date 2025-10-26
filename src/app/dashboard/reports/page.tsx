import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CalendarIcon, FileDown } from "lucide-react";

export default function ReportsPage() {
  return (
    <div className="flex items-center justify-center h-full">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="font-headline">Generate Reports</CardTitle>
          <CardDescription>
            This feature is under construction. Soon you'll be able to generate and export detailed reports.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="space-y-2">
                <label className="text-sm font-medium">Report Type</label>
                <Select disabled>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a report type" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="sales">Sales Overview</SelectItem>
                        <SelectItem value="campaign">Campaign Performance</SelectItem>
                        <SelectItem value="client">Client Activity</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-2">
                <label className="text-sm font-medium">Date Range</label>
                <Popover>
                    <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal" disabled>
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        Pick a date
                    </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                        <Calendar mode="range" />
                    </PopoverContent>
                </Popover>
            </div>
            <Button className="w-full" disabled>
                <FileDown className="mr-2 h-4 w-4" />
                Export Report
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}
