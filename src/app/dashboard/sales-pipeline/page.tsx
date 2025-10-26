'use client';

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger, DropdownMenuSub, DropdownMenuSubTrigger, DropdownMenuSubContent, DropdownMenuRadioGroup, DropdownMenuRadioItem } from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Client, ClientStatus, User } from "@/lib/types";
import { cn } from "@/lib/utils";
import { MoreHorizontal, Loader2 } from "lucide-react";
import { useFirestore, useCollection, updateDocumentNonBlocking } from "@/firebase";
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

export default function SalesPipelinePage() {
  const firestore = useFirestore();
  
  const clientsCollectionRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'clients');
  }, [firestore]);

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
              try {
                const userRef = doc(firestore, "users", client.ownerId);
                const userSnap = await getDoc(userRef);
                if (userSnap.exists()) {
                  ownerDetails = userSnap.data() as User;
                }
              } catch (e) {
                console.error("Error fetching owner details:", e);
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

  const handleStatusChange = (clientId: string, newStatus: ClientStatus) => {
    if (!firestore) return;
    const clientRef = doc(firestore, 'clients', clientId);
    updateDocumentNonBlocking(clientRef, { status: newStatus });
  };

  const pipelineClients = enrichedClients.filter(c => c.status === 'Prospect' || c.status === 'Negotiation');
  const displayLoading = isLoading || isEnriching;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Sales Pipeline</CardTitle>
        <CardDescription>
          Track prospects as they move through the negotiation and closing stages.
        </CardDescription>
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
              <TableHead>Prospect</TableHead>
              <TableHead>Stage</TableHead>
              <TableHead className="hidden md:table-cell">Owner</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pipelineClients.map((client) => (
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
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger>Move to</DropdownMenuSubTrigger>
                        <DropdownMenuSubContent>
                          <DropdownMenuRadioGroup 
                            value={client.status} 
                            onValueChange={(value) => handleStatusChange(client.id, value as ClientStatus)}
                          >
                            <DropdownMenuRadioItem value="Prospect">Prospect</DropdownMenuRadioItem>
                            <DropdownMenuRadioItem value="Negotiation">Negotiation</DropdownMenuRadioItem>
                            <DropdownMenuRadioItem value="Closed-Won">Closed-Won</DropdownMenuRadioItem>
                            <DropdownMenuRadioItem value="Closed-Lost">Closed-Lost</DropdownMenuRadioItem>
                          </DropdownMenuRadioGroup>
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                      <DropdownMenuItem>View History</DropdownMenuItem>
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
