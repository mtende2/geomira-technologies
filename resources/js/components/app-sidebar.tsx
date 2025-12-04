import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import { BookOpen, Folder, LayoutGrid, User, Settings, List, Crown  } from 'lucide-react';
import AppLogo from './app-logo';

const mainNavItems: NavItem[] = [
    
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
  
    {
        title: 'Administration',
        href: '/Admin',
        icon: Crown,
    },
 
    {
    title: 'User management',
    href: '/users',
    icon: User,
},

{
    title: 'System Requests',
    href: '/requests',
    icon: List, // Make sure Tasks is imported correctly from lucide-react
},

{
    title: 'Settings',
    href: '/settings',
    icon: Settings, // Import Settings icon from lucide-react
},

{
    title: 'Clients',
    href: '/clients',
    icon: User,
},

{
    title: 'Staffs',
    href: '/staffs',
    icon: User, // Or replace with a proper staff icon if you have one
},

];

const footerNavItems: NavItem[] = [
    {
        title: 'Repository',
        href: 'https://github.com/mtende2',
        icon: Folder,
    },

];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>

        </Sidebar>









    );
}
