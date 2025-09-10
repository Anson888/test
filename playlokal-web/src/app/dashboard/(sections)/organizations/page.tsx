'use client';

import OrganizationCard from '@/components/dashboard/tabs/OrganizationsTab/OrganizationCard';
import OrganizationFormModal from '@/components/OrganizationFormModal';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';

export default function OrganizationsPage() {
    const router = useRouter();
    const [showModal, setShowModal] = useState(false);
    const { data: session, status } = useSession();
    const handleOrganizationSelect = (orgId: number) => {
        router.push(`/dashboard/organizations/${orgId}`);
    };
    console.log("First organization in session:", session?.user);
    return (
        <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-medium text-gray-900">Organizations</h3>
                    <button
                        className="inline-flex items-center px-3 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                        onClick={() => setShowModal(true)}
                    >
                        <span className="mr-2">➕</span>
                        New Organization
                    </button>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {status === "loading" ? (
                        <div>Loading...</div>
                    ) : (
                        (session?.user?.organizations ?? []).map(org => (
                            <OrganizationCard
                                key={org.Organizations.Id}
                                {...org.Organizations}
                                onSelect={handleOrganizationSelect} />
                        ))
                    )}
                </div>
            </div>
            <OrganizationFormModal show={showModal} onClose={() => setShowModal(false)} />
        </div>
    );
}
