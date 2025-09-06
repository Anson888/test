'use client';

import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { usePathname, redirect } from 'next/navigation';
import { useState } from 'react';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { data: session } = useSession({
        required: true,
        onUnauthenticated() {
            redirect('/login');
        },
    });
    const pathname = usePathname();
    const [userRole, setUserRole] = useState<'team_manager' | 'organization_admin' | 'player'>('organization_admin');  // I need to implement roles in the DB and API

    const commonTabs = [
        { id: 'overview', label: 'Overview', icon: '📊', href: '/dashboard' },
        { id: 'account', label: 'Account', icon: '👤', href: '/dashboard/account' },
    ];

    const organizationAdminTabs = [
        { id: 'organizations', label: 'Organizations', icon: '🏢', href: '/dashboard/organizations' },
        { id: 'leagues', label: 'Leagues', icon: '🏆', href: '/dashboard/leagues' }, // <-- Added Leagues tab
        { id: 'seasons', label: 'Seasons', icon: '📅', href: '/dashboard/seasons' },
        { id: 'teams', label: 'Teams', icon: '⚡', href: '/dashboard/teams' },
        { id: 'registrations', label: 'Registrations', icon: '📝', href: '/dashboard/registrations' },
        { id: 'payments', label: 'Payments', icon: '💰', href: '/dashboard/payments' },
    ];


    const teamManagerTabs = [
        { id: 'teams', label: 'My Teams', icon: '⚡', href: '/dashboard/teams' }
    ];

    const playerTabs = [
        ...teamManagerTabs,
        { id: 'payments', label: 'Payments', icon: '💰', href: '/dashboard/payments' },
        { id: 'registrations', label: 'Registrations', icon: '📝', href: '/dashboard/registrations' }
    ];

    const tabs = [
        ...commonTabs,
        ...(userRole === 'organization_admin'
            ? organizationAdminTabs
            : userRole === 'player'
                ? playerTabs
                : teamManagerTabs),
    ];

    const getActiveTab = (path: string) => {
        if (path === '/dashboard') return 'overview';
        const section = path.split('/')[2]; // /dashboard/section/...
        return section || 'overview';
    };

    const activeTab = getActiveTab(pathname);

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Dashboard Header */}
            <div className="bg-white shadow">
                <div className="px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-semibold text-gray-900">Admin Dashboard</h1>
                        <p className="mt-1 text-sm text-gray-600">
                            Welcome back, {session?.user?.firstName}
                        </p>
                    </div>
                    <button
                        onClick={() => {
                            const roles = ['organization_admin', 'team_manager', 'player'] as const;
                            const currentIndex = roles.indexOf(userRole);
                            setUserRole(roles[(currentIndex + 1) % roles.length]);
                        }}
                    >
                        Switch Role (Current: {userRole})
                    </button>
                </div>
            </div>

            {/* Main Layout: Sidebar + Content */}
            <div className="flex min-h-[calc(100vh-80px)]">
                {/* Sidebar Tabs */}
                <aside className="w-64 bg-white border-r flex flex-col py-8 px-4 gap-2">
                    <nav aria-label="Sidebar Tabs" className="flex flex-col gap-2">
                        {tabs.map((tab) => (
                            <Link
                                key={tab.id}
                                href={tab.href}
                                className={`${activeTab === tab.id
                                    ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-500'
                                    : 'text-gray-700 hover:bg-gray-100 border-l-4 border-transparent'
                                    } flex items-center gap-2 px-4 py-3 rounded-md font-medium text-base transition-colors`}
                            >
                                <span>{tab.icon}</span>
                                <span>{tab.label}</span>
                            </Link>
                        ))}
                    </nav>
                </aside>
                {/* Tab Content */}
                <main className="flex-1 p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
