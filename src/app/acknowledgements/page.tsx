'use client';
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
import { format } from 'date-fns';
import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export default function AcknowledgementsPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  if (loading) {
    return <div className="flex h-full w-full items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }
  
  if (!user || user.role !== 'HR') {
    router.push('/login');
    return null;
  }

  const getInitials = (name: string) => {
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[1][0]}`;
    }
    return names[0]?.[0] || '';
  };

  const allAcknowledgments = db.acknowledgments.map(ack => {
    const policy = db.policies.find(p => p.id === ack.policyId);
    const employee = db.users.find(u => u.id === ack.userId);
    return {
        ...ack,
        policy,
        employee
    }
  }).sort((a, b) => new Date(b.acknowledgedAt).getTime() - new Date(a.acknowledgedAt).getTime());


  return (
    <Card>
      <CardHeader>
        <CardTitle>All Policy Acknowledgments</CardTitle>
        <CardDescription>A complete log of all acknowledgments from employees.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Employee</TableHead>
              <TableHead>Policy</TableHead>
              <TableHead className="hidden md:table-cell">Version</TableHead>
              <TableHead className="text-right">Acknowledged On</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {allAcknowledgments.map(ack => (
                ack.employee && ack.policy && (
                    <TableRow key={ack.id}>
                        <TableCell>
                            <div className="flex items-center gap-3">
                                <Avatar className="h-9 w-9">
                                    <AvatarImage src={`https://i.pravatar.cc/150?u=${ack.employee.id}`} />
                                    <AvatarFallback>{getInitials(ack.employee.name)}</AvatarFallback>
                                </Avatar>
                                <div className="font-medium">{ack.employee.name}</div>
                            </div>
                        </TableCell>
                        <TableCell>
                            <Link href={`/policy/${ack.policy.id}`} className="hover:underline">
                                {ack.policy.title}
                            </Link>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                            <Badge variant="outline">{ack.policy.version}</Badge>
                        </TableCell>
                        <TableCell className="text-right">{format(new Date(ack.acknowledgedAt), 'PPP p')}</TableCell>
                    </TableRow>
                )
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
