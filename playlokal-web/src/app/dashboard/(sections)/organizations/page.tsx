'use client';

import { organizations } from '@/constants/data';
import { Organization } from '@/constants/types';
import OrganizationCard from '@/components/dashboard/tabs/OrganizationsTab/OrganizationCard';
import { useRouter } from 'next/navigation';

export default function OrganizationsPage() {
    const router = useRouter();

    const handleOrganizationSelect = (orgId: string) => {
        router.push(`/dashboard/organizations/${orgId}`);
    };

    return (
        <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-medium text-gray-900">Organizations</h3>
                    <button className="inline-flex items-center px-3 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
                        <span className="mr-2">➕</span>
                        New Organization
                    </button>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {organizations.map(org => (
                        <OrganizationCard
                            memberCount={0} key={org.id}
                            {...org}
                            onSelect={handleOrganizationSelect} />
                    ))}
                </div>
            </div>
        </div>
    );
}
