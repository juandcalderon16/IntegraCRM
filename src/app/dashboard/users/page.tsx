'use client';
import {
  Avatar,
  AvatarFallback
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { User } from "@/lib/types";
import { MoreHorizontal, PlusCircle, Search, Construction } from "lucide-react";
import { AddUserDialog } from "@/components/users/AddUserDialog";
import { useState } from "react";


export default function UsersPage() {
  const [isAddUserOpen, setAddUserOpen] = useState(false);
  
  const users: User[] = []; // Empty array to avoid errors
  const isLoading = false; // Set loading to false

  return (
    <>
      <AddUserDialog isOpen={isAddUserOpen} onOpenChange={setAddUserOpen} />
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
              <div>
                  <CardTitle className="font-headline">Users</CardTitle>
                  <CardDescription>
                  Manage your team members and their account permissions.
                  </CardDescription>
              </div>
              <div className="flex items-center gap-2">
                  <div className="relative">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input placeholder="Search users..." className="pl-8 w-48" disabled />
                  </div>
                  <Button onClick={() => setAddUserOpen(true)}>
                      <PlusCircle className="mr-2 h-4 w-4" />
                      Add User
                  </Button>
              </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <Construction className="h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-semibold">Under Construction</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              User management is currently being worked on. Please check back later.
            </p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
