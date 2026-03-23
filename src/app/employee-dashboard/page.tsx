'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useAuth } from '@/hooks/use-auth';
import { db } from '@/lib/db';
import { Policy } from '@/lib/types';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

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
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Your Policies</h1>
        <p className="text-muted-foreground">
          Please review and acknowledge the following policies.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {policies.map((policy: Policy) => {
          const isAcknowledged = acknowledgedPolicyIds.has(policy.id);
          return (
            <Card key={policy.id} className="flex flex-col">
              <CardHeader>
                <div className="flex items-start justify-between">
                    <CardTitle className="text-xl">{policy.title}</CardTitle>
                    <Badge variant={isAcknowledged ? 'secondary' : 'default'} className={`whitespace-nowrap ${isAcknowledged ? 'bg-green-100 text-green-800 border-green-200' : 'bg-yellow-100 text-yellow-800 border-yellow-200'}`}>
                        {isAcknowledged ? <CheckCircle2 className="mr-1 h-4 w-4" /> : <AlertCircle className="mr-1 h-4 w-4" />}
                        {isAcknowledged ? 'Acknowledged' : 'Pending'}
                    </Badge>
                </div>
                <CardDescription>{policy.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                {/* Content can be added here if needed */}
              </CardContent>
              <CardFooter>
                <Link href={`/policy/${policy.id}`} passHref className="w-full">
                  <Button className="w-full" variant={isAcknowledged ? 'outline' : 'default'}>
                    {isAcknowledged ? 'View Policy' : 'Review and Acknowledge'}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
