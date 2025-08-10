'use client';
import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';
import OrganizationsTab from '../../../components/dashboard/tabs/OrganizationsTab';
import AccountTab from '../../../components/dashboard/tabs/AccountTab';
import OverviewTab from '../../../components/dashboard/tabs/OverviewTab';
import RegistrationsTab from '../../../components/dashboard/tabs/RegistrationsTab';
import PaymentsTab from '../../../components/dashboard/tabs/PaymentsTab';

export default function Dashboard() {
    const { data: session } = useSession({
        required: true,
        onUnauthenticated() {
            redirect('/login');
        },
    });

    const [activeTab, setActiveTab] = useState('overview');
    const isAdmin = true;//session?.user?.role === 'admin';

    const tabs = [
        { id: 'overview', label: 'Overview', icon: '📊' },
        { id: 'account', label: 'Account', icon: '👤' },
        { id: 'organizations', label: 'Organizations', icon: '🏢' },
        { id: 'registrations', label: 'Registrations', icon: '📝' },
        { id: 'payments', label: 'Payments', icon: '💰' },
    ];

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
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`${activeTab === tab.id
                                ? 'border-blue-500 text-blue-600'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2`}
                        >
                            <span>{tab.icon}</span>
                            <span>{tab.label}</span>
                        </button>
                    ))}
                </nav>
            </div>

            {/* Tab Content */}
            <div className="px-4 sm:px-6 lg:px-8 py-6">
                {activeTab === 'overview' && (
                    <OverviewTab />
                )}

                {activeTab === 'account' && (
                    <AccountTab />
                )}

                {activeTab === 'organizations' && (
                    <OrganizationsTab />
                )}

                {activeTab === 'registrations' && (
                    <RegistrationsTab />
                )}

                {activeTab === 'payments' && (
                    <PaymentsTab />
                )}
            </div>
        </div>
    );
}