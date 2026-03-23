'use client';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { db } from '@/lib/db';
import { Policy } from '@/lib/types';
import { format } from 'date-fns';
import { FileText, PlusCircle, Users, AlertCircle, FilePlus, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
    const policies = db.policies;
    const employees = db.users.filter(u => u.role === 'Employee');
    const totalPolicies = policies.length;
    const totalEmployees = employees.length;
    
    const pendingAcknowledgments = employees.reduce((count, employee) => {
        const acknowledgedPolicyIds = new Set(db.acknowledgments.filter(a => a.userId === employee.id).map(a => a.policyId));
        return count + (totalPolicies - acknowledgedPolicyIds.size);
    }, 0);


  return (
    <div className="grid auto-rows-max items-start gap-4 md:gap-8">
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3">
            <Card>
                <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium flex items-center justify-between">
                        Total Policies
                        <FileText className="h-4 w-4 text-muted-foreground" />
                    </CardTitle>
                    <CardDescription>All company policies managed in the system.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{totalPolicies}</div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium flex items-center justify-between">
                        Total Employees
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardTitle>
                    <CardDescription>Number of employees in the system.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{totalEmployees}</div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium flex items-center justify-between">
                        Pending Acknowledgments
                        <AlertCircle className="h-4 w-4 text-muted-foreground" />
                    </CardTitle>
                    <CardDescription>Total outstanding policy acknowledgments.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{pendingAcknowledgments}</div>
                </CardContent>
            </Card>
        </div>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Policies</CardTitle>
                    <CardDescription>
                        Manage company policies and view their status.
                    </CardDescription>
                </div>
                <Link href="/create-policy" passHref>
                  <Button size="sm" className="gap-1">
                    <FilePlus className="h-4 w-4" />
                    Create New Policy
                  </Button>
                </Link>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Title</TableHead>
                            <TableHead className="hidden md:table-cell">Version</TableHead>
                            <TableHead className="hidden md:table-cell">Acknowledgments</TableHead>
                            <TableHead className="hidden sm:table-cell">Effective Date</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {policies.map((policy: Policy) => {
                            const acknowledgmentsForPolicy = db.acknowledgments.filter(a => a.policyId === policy.id).length;
                            const status = `${acknowledgmentsForPolicy} / ${totalEmployees}`;
                            return (
                                <TableRow key={policy.id}>
                                    <TableCell>
                                        <div className="font-medium">{policy.title}</div>
                                    </TableCell>
                                    <TableCell className="hidden md:table-cell">{policy.version}</TableCell>
                                    <TableCell className="hidden md:table-cell">{status}</TableCell>
                                    <TableCell className="hidden sm:table-cell">{format(new Date(policy.effectiveDate), 'PPP')}</TableCell>
                                    <TableCell className="text-right">
                                        <Link href={`/policy/${policy.id}`} passHref>
                                            <Button variant="outline" size="sm">
                                                View
                                                <ArrowRight className="ml-2 h-4 w-4"/>
                                            </Button>
                                        </Link>
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    </div>
  );
}
