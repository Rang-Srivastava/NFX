'use client';
import { useAuth } from '@/hooks/use-auth';
import { LogOut, User as UserIcon, Bell } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import Link from 'next/link';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
} from '@/components/ui/sidebar';
import { MainNav } from './main-nav';
import { Logo } from './ui/logo';
import { db } from '@/lib/db';
import { Policy } from '@/lib/types';
import { Badge } from './ui/badge';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();

  const getInitials = (name: string | undefined) => {
    if (!name) return '';
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[1][0]}`;
    }
    return names[0]?.[0] || '';
  };

  const pendingPolicies: Policy[] = user && user.role === 'Employee'
    ? db.policies.filter(policy => 
        !db.acknowledgments.some(ack => ack.userId === user.id && ack.policyId === policy.id)
      )
    : [];
  const pendingCount = pendingPolicies.length;

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Link href="/" className="flex items-center gap-2 md:text-base">
            <Logo className="h-6 w-6 text-primary" />
            <div className="flex flex-col items-start duration-200 group-data-[collapsible=icon]:opacity-0">
              <span className="text-lg font-semibold">CompliTrack HR</span>
              <span className="text-xs font-normal text-muted-foreground -mt-1">
                by Nickelfox Technologies
              </span>
            </div>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <MainNav />
        </SidebarContent>
        <SidebarFooter>
          {/* Footer content if any */}
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur md:px-6">
          <SidebarTrigger className="md:hidden" />
          <div className="flex w-full items-center gap-4">
            <div className="ml-auto flex items-center gap-4">
              <Logo />
              {user && (
                <>
                {user.role === 'Employee' && (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="rounded-full relative">
                        <Bell className="h-5 w-5" />
                        {pendingCount > 0 && (
                          <Badge variant="destructive" className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full p-1 text-xs">
                            {pendingCount}
                          </Badge>
                        )}
                        <span className="sr-only">Notifications</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-[300px]">
                      <DropdownMenuLabel>Pending Policies</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      {pendingCount > 0 ? (
                        pendingPolicies.map((policy) => (
                          <Link href={`/policy/${policy.id}`} key={policy.id} passHref>
                            <DropdownMenuItem className="cursor-pointer">
                              <div>
                                <p className="font-semibold">{policy.title}</p>
                                <p className="text-xs text-muted-foreground">
                                  Click to review and acknowledge.
                                </p>
                              </div>
                            </DropdownMenuItem>
                          </Link>
                        ))
                      ) : (
                        <p className="p-4 text-center text-sm text-muted-foreground">
                          No pending acknowledgements.
                        </p>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
                
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="secondary" size="icon" className="rounded-full">
                      <Avatar>
                        <AvatarImage src={`https://i.pravatar.cc/150?u=${user.id}`} />
                        <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                      </Avatar>
                      <span className="sr-only">Toggle user menu</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>
                        <div className="flex flex-col space-y-1">
                            <p className="text-sm font-medium leading-none">{user.name}</p>
                            <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                        </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <Link href="/profile" passHref>
                      <DropdownMenuItem>
                          <UserIcon className="mr-2 h-4 w-4" />
                          <span>Profile</span>
                      </DropdownMenuItem>
                    </Link>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={logout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Log out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                </>
              )}
            </div>
          </div>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
