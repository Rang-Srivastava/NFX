'use client';

import { Badge } from '@/components/ui/badge';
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
import { useAuth } from '@/hooks/use-auth';
import { db } from '@/lib/db';
import { Policy } from '@/lib/types';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';

export default function EmployeeDashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();

  if (loading) {
      return <div>Loading...</div>
  }
  
  if (!user) {
    router.push('/login');
    return null;
  }

  const policies = db.policies;
  const acknowledgments = db.acknowledgments.filter(ack => ack.userId === user.id);
  const acknowledgedPolicyIds = new Set(acknowledgments.map(ack => ack.policyId));

  return (
    <div className="grid auto-rows-max items-start gap-4 md:gap-8">
      <div className="mb-2">
        <h1 className="text-3xl font-bold">Your Policies</h1>
        <p className="text-muted-foreground">
          Please review and acknowledge the following company policies.
        </p>
      </div>
      <Card>
        <CardHeader>
            <CardTitle>Policy List</CardTitle>
            <CardDescription>
                All policies assigned to you for acknowledgment.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Policy</TableHead>
                        <TableHead className="hidden md:table-cell">Version</TableHead>
                        <TableHead className="hidden sm:table-cell">Effective Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {policies.map((policy: Policy) => {
                        const isAcknowledged = acknowledgedPolicyIds.has(policy.id);
                        return (
                        <TableRow key={policy.id}>
                            <TableCell>
                                <div className="font-medium">{policy.title}</div>
                            </TableCell>
                            <TableCell className="hidden md:table-cell">{policy.version}</TableCell>
                            <TableCell className="hidden sm:table-cell">{format(new Date(policy.effectiveDate), 'PPP')}</TableCell>
                            <TableCell>
                                <Badge variant={isAcknowledged ? 'secondary' : 'default'} className={`whitespace-nowrap ${isAcknowledged ? 'bg-green-100 text-green-800 border-green-200' : 'bg-yellow-100 text-yellow-800 border-yellow-200'}`}>
                                    {isAcknowledged ? <CheckCircle2 className="mr-1 h-4 w-4" /> : <AlertCircle className="mr-1 h-4 w-4" />}
                                    {isAcknowledged ? 'Acknowledged' : 'Pending'}
                                </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                                <Link href={`/policy/${policy.id}`} passHref>
                                    <Button variant={isAcknowledged ? 'outline' : 'default'} size="sm">
                                        {isAcknowledged ? 'View' : 'Review'}
                                        <ArrowRight className="ml-2 h-4 w-4" />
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
