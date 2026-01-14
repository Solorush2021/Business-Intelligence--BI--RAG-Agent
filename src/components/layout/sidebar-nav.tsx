'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, BrainCircuit, FileText } from 'lucide-react';
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const Icon = () => (
    <div style={{ color: 'hsl(var(--sidebar-primary))' }}>
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
            <path d="M50 10C27.9086 10 10 27.9086 10 50C10 72.0914 27.9086 90 50 90C72.0914 90 90 72.0914 90 50C90 27.9086 72.0914 10 50 10Z" fill="currentColor"/>
            <path d="M35 65V45" stroke="hsl(var(--sidebar-primary-foreground))" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M50 65V35" stroke="hsl(var(--sidebar-primary-foreground))" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M65 65V55" stroke="hsl(var(--sidebar-primary-foreground))" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
    </div>
);


export function SidebarNav() {
  const pathname = usePathname();
  const userAvatar = PlaceHolderImages.find(image => image.id === 'user-avatar');

  const navItems = [
    { href: '/', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/query', label: 'Query Data', icon: BrainCircuit },
    { href: '/reports', label: 'Reports', icon: FileText },
  ];

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2 group-data-[collapsible=icon]:justify-center">
            <Icon />
            <span className="text-lg font-semibold group-data-[collapsible=icon]:hidden">Data Insights Ace</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} passHref legacyBehavior>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <Link href="/settings" passHref legacyBehavior>
             <SidebarMenuButton isActive={pathname === '/settings'} tooltip="Settings">
                <Avatar className="h-7 w-7">
                    {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt="User Avatar" />}
                    <AvatarFallback>AD</AvatarFallback>
                </Avatar>
                <span>Admin User</span>
            </SidebarMenuButton>
        </Link>
      </SidebarFooter>
    </>
  );
}
