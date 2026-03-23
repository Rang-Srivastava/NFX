import { db } from '@/lib/db';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { PolicyAcknowledgeForm } from '@/components/policy-acknowledge-form';
import { cookies } from 'next/headers';
import { User } from '@/lib/types';
import { PolicySummary } from '@/components/policy-summary';
import { Table, TableBody, TableCell, TableHeader, TableRow, TableHead } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { CheckCircle } from 'lucide-react';


async function getPolicyData(id: string) {
    const policy = db.policies.find(p => p.id === id);
    if (!policy) return null;
    
    // This is a mock. In a real app, you'd get the user from a server session.
    const cookieStore = cookies();
    const userCookie = cookieStore.get('user');
    const user: User | null = userCookie ? JSON.parse(userCookie.value) : null;

    const acknowledgments = db.acknowledgments.filter(a => a.policyId === id);
    const employeeUsers = db.users.filter(u => u.role === 'Employee');

    const acknowledgmentStatus = employeeUsers.map(emp => {
        const ack = acknowledgments.find(a => a.userId === emp.id);
        return {
            employee: emp,
            acknowledgedAt: ack ? ack.acknowledgedAt : null,
        }
    });

    return { policy, user, acknowledgments, acknowledgmentStatus };
}

export default async function PolicyPage({ params }: { params: { id: string } }) {
  const data = await getPolicyData(params.id);

  if (!data || !data.policy) {
    notFound();
  }

  const { policy, user, acknowledgmentStatus } = data;
  const isAcknowledged = user ? db.acknowledgments.some(a => a.policyId === policy.id && a.userId === user.id) : false;

  const getInitials = (name: string) => {
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[1][0]}`;
    }
    return names[0][0];
  };

  return (
    <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
            <Card>
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle className="text-3xl font-bold">{policy.title}</CardTitle>
                            <CardDescription className="mt-2">{policy.description}</CardDescription>
                        </div>
                        <Badge variant="outline">Effective {format(new Date(policy.effectiveDate), 'PPP')}</Badge>
                    </div>
                </CardHeader>
                <CardContent className="prose prose-stone dark:prose-invert max-w-none">
                    {user?.role === 'Employee' && !isAcknowledged ? (
                        <PolicyAcknowledgeForm policy={policy} userId={user.id} />
                    ) : (
                        // A simple div for HR or acknowledged employees
                        <div className="p-4 border rounded-lg bg-secondary/20">
                            <div dangerouslySetInnerHTML={{ __html: policy.content.replace(/\n/g, '<br />') }} />
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
        <div className="md:col-span-1 flex flex-col gap-8">
            {user?.role === 'HR' && (
                <>
                <PolicySummary content={policy.content} />
                <Card>
                    <CardHeader>
                        <CardTitle>Acknowledgment Status</CardTitle>
                        <CardDescription>Who has acknowledged this policy.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Employee</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {acknowledgmentStatus.map(status => (
                                     <TableRow key={status.employee.id}>
                                         <TableCell className="font-medium flex items-center gap-2">
                                            <Avatar className="h-8 w-8">
                                                <AvatarImage src={`https://i.pravatar.cc/150?u=${status.employee.id}`} />
                                                <AvatarFallback>{getInitials(status.employee.name)}</AvatarFallback>
                                            </Avatar>
                                            {status.employee.name}
                                         </TableCell>
                                         <TableCell>
                                             {status.acknowledgedAt ? (
                                                 <div className="flex items-center gap-2 text-green-600">
                                                    <CheckCircle className="h-4 w-4" />
                                                    <span className="text-sm">{format(new Date(status.acknowledgedAt), 'PP')}</span>
                                                 </div>
                                             ) : (
                                                 <Badge variant="outline">Pending</Badge>
                                             )}
                                         </TableCell>
                                     </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
                </>
            )}
            {user?.role === 'Employee' && isAcknowledged && (
                <Card className="bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800">
                    <CardHeader className="text-center">
                        <CheckCircle className="mx-auto h-12 w-12 text-green-500 mb-2"/>
                        <CardTitle className="text-green-800 dark:text-green-300">Policy Acknowledged</CardTitle>
                        <CardDescription className="text-green-700 dark:text-green-400">
                            You acknowledged this policy on {format(new Date(db.acknowledgments.find(a => a.policyId === policy.id && a.userId === user.id)!.acknowledgedAt), 'PPP')}.
                        </CardDescription>
                    </CardHeader>
                </Card>
            )}
        </div>
    </div>
  );
}
