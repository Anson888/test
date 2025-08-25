'use client';

import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { usePathname, redirect } from 'next/navigation';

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
    const userRole: 'team_manager' | 'organization_admin' = 'organization_admin';  // I need to implement roles in the DB and API

    const commonTabs = [
        { id: 'overview', label: 'Overview', icon: '📊', href: '/dashboard' },
        { id: 'account', label: 'Account', icon: '👤', href: '/dashboard/account' },
    ];

    const organizationAdminTabs = [
        { id: 'organizations', label: 'Organizations', icon: '🏢', href: '/dashboard/organizations' },
        { id: 'registrations', label: 'Registrations', icon: '📝', href: '/dashboard/registrations' },
        { id: 'payments', label: 'Payments', icon: '💰', href: '/dashboard/payments' },
    ];

    // Using hardcoded organization and league IDs for testing the schedule
    const testOrgId = 'org1';  // This should match one of the organization IDs from mock data
    const testLeagueId = 'l1'; // This should match one of the league IDs from mock data
    const teamManagerTabs = [
        { id: 'teams', label: 'My Teams', icon: '⚡', href: '/dashboard/teams' },
        { id: 'schedule', label: 'Schedule', icon: '📅', href: `/dashboard/schedule/${testOrgId}/${testLeagueId}` }
    ];

    const tabs = [
        ...commonTabs,
        ...(userRole === 'organization_admin' ? organizationAdminTabs : teamManagerTabs),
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
                            Welcome back, {session?.user?.name}
                        </p>
                    </div>
                </div>
            </div>

            {/* Tab Navigation */}
            <div className="border-b border-gray-200 bg-white">
                <nav className="px-4 sm:px-6 lg:px-8 flex space-x-8" aria-label="Tabs">
                    {tabs.map((tab) => (
                        <Link
                            key={tab.id}
                            href={tab.href}
                            className={`${activeTab === tab.id
                                ? 'border-blue-500 text-blue-600'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2`}
                        >
                            <span>{tab.icon}</span>
                            <span>{tab.label}</span>
                        </Link>
                    ))}
                </nav>
            </div>

            {/* Tab Content */}
            <div className="px-4 sm:px-6 lg:px-8 py-6">
                {children}
            </div>
        </div>
    );
}
