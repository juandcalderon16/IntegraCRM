'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Client, ClientStatus, User } from "@/lib/types";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { MoreHorizontal, PlusCircle, FileDown, Loader2 } from "lucide-react";
import { useFirestore, useCollection } from "@/firebase";
import { collection, doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { useMemoFirebase } from "@/firebase/provider";

const statusColors: Record<ClientStatus, string> = {
  "Prospect": "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800",
  "Negotiation": "bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-300 dark:border-yellow-800",
  "Closed-Won": "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-800",
  "Closed-Lost": "bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800",
};

type EnrichedClient = Client & { ownerDetails?: User };

export default function ClientsPage() {
  const firestore = useFirestore();
  const clientsCollectionRef = useMemoFirebase(() => firestore ? collection(firestore, 'clients') : null, [firestore]);
  const { data: clients, isLoading } = useCollection<Client>(clientsCollectionRef);
  const [enrichedClients, setEnrichedClients] = useState<EnrichedClient[]>([]);
  const [isEnriching, setIsEnriching] = useState(false);

  useEffect(() => {
    if (clients && firestore) {
      const enrichClients = async () => {
        setIsEnriching(true);
        const enriched = await Promise.all(
          clients.map(async (client) => {
            let ownerDetails: User | undefined = undefined;
            if (client.ownerId) {
              const userRef = doc(firestore, "users", client.ownerId);
              const userSnap = await getDoc(userRef);
              if (userSnap.exists()) {
                ownerDetails = userSnap.data() as User;
              }
            }
            return { ...client, ownerDetails };
          })
        );
        setEnrichedClients(enriched);
        setIsEnriching(false);
      };
      enrichClients();
    }
  }, [clients, firestore]);

  const displayLoading = isLoading || isEnriching;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="font-headline">Clients & Prospects</CardTitle>
            <CardDescription>
              View, manage, and track all your customer relationships.
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline">
              <FileDown className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Add Client
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
         {displayLoading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Client</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hidden md:table-cell">Owner</TableHead>
              <TableHead className="hidden lg:table-cell">Created At</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {enrichedClients.map((client) => (
              <TableRow key={client.id}>
                <TableCell>
                  <div className="font-medium">{client.name}</div>
                  <div className="text-sm text-muted-foreground">{client.company}</div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={cn("border", statusColors[client.status])}>
                    {client.status}
                  </Badge>
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  {client.ownerDetails ? (
                    <div className="flex items-center gap-2">
                        <Avatar className="h-7 w-7">
                            <AvatarFallback>{client.ownerDetails.firstName?.charAt(0)}{client.ownerDetails.lastName?.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span>{client.ownerDetails.firstName} {client.ownerDetails.lastName}</span>
                    </div>
                  ) : (
                    <span className="text-muted-foreground">N/A</span>
                  )}
                </TableCell>
                <TableCell className="hidden lg:table-cell">
                  {format(new Date(client.createdAt), 'PP')}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Toggle menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem>View Details</DropdownMenuItem>
                      <DropdownMenuItem>Edit</DropdownMenuItem>
                      <DropdownMenuItem>Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        )}
      </CardContent>
    </Card>
  );
}
