'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import {
  FilePlus,
  LayoutDashboard,
  User as UserIcon,
  ClipboardCheck,
} from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';

export function MainNav() {
  const pathname = usePathname();
  const { user } = useAuth();

  const commonRoutes = [
    {
      href: '/profile',
      label: 'Profile',
      icon: UserIcon,
      active: pathname === '/profile',
    },
  ];

  const hrRoutes = [
    {
      href: '/dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
      active: pathname === '/dashboard',
    },
    {
      href: '/create-policy',
      label: 'New Policy',
      icon: FilePlus,
      active: pathname === '/create-policy',
    },
    {
      href: '/acknowledgements',
      label: 'Acknowledgements',
      icon: ClipboardCheck,
      active: pathname === '/acknowledgements',
    },
  ];

  const employeeRoutes = [
    {
      href: '/employee-dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
      active: pathname === '/employee-dashboard',
    },
  ];
  
  let routes = commonRoutes;
  if (user?.role === 'HR') {
    routes = [...hrRoutes, ...commonRoutes];
  } else if (user?.role === 'Employee') {
    routes = [...employeeRoutes, ...commonRoutes];
  }

  return (
    <SidebarMenu>
      {routes.map(route => (
        <SidebarMenuItem key={route.href}>
          <Link href={route.href} passHref>
            <SidebarMenuButton isActive={route.active} tooltip={route.label}>
              <route.icon />
              <span>{route.label}</span>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
