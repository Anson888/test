'use client';
import { useState, useEffect } from "react";
import { useParams, useRouter } from 'next/navigation';
import { organizations } from '@/constants/data';
import { Organization, League } from '@/types/types';
import LeagueCard from '@/components/dashboard/tabs/OrganizationsTab/LeagueCard';
import LeagueFormModal from '@/components/LeagueFormModal';
import { useSession } from "next-auth/react";

export default function OrganizationPage() {
    const router = useRouter();
    const { orgId } = useParams();
    const { data: session } = useSession();
    console.log("Session data in org page:", session);
    // Find the organization from session based on orgId
    const sessionOrg = (session?.user?.organizations ?? []).find(org => String(org.Organizations.Id) === String(orgId))?.Organizations;
    const [orgLeagues, setOrgLeagues] = useState<League[]>([]);
    useEffect(() => {
        async function fetchLeagues() {
            if (!orgId) return;
            try {
                const res = await fetch(`/api/getLeagues?orgId=${orgId}`);
                if (!res.ok) throw new Error('Failed to fetch leagues');
                const data = await res.json();
                console.log("Fetched leagues:", data);
                setOrgLeagues(data);
            } catch (error) {
                console.error('Error fetching leagues:', error);
            }
        }
        fetchLeagues();
    }, [orgId]);
    const [orgInfo, setOrgInfo] = useState({
        name: "",
        address: "",
        phone: "",
        email: "",
    });
    const [editing, setEditing] = useState(false);
    const [showLeagueModal, setShowLeagueModal] = useState(false);

    useEffect(() => {
        if (sessionOrg) {
            setOrgInfo({
                name: sessionOrg.Name ?? "",
                address: sessionOrg.Address ?? "",
                phone: sessionOrg.Phone ?? "",
                email: sessionOrg.Email ?? "",
            });
        }
    }, [sessionOrg]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setOrgInfo({ ...orgInfo, [e.target.name]: e.target.value });
    };

    const handleLeagueSelect = (leagueId: string) => {
        router.push(`/dashboard/organizations/${orgId}/leagues/${leagueId}`);
    };

    const handleScheduleGames = (leagueId: string) => {
        router.push(`/dashboard/schedule/${orgId}/${leagueId}`);
    };

    const handleViewSchedule = (leagueId: string) => {
        router.push(`/dashboard/schedule/${orgId}/${leagueId}`);
    };



    const handleUpdateLeagueInfo = async () => {
        setEditing(!editing);
        if (editing) {
            try {
                const res = await fetch(`/api/updateOrganization?id=${orgId}`, {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(orgInfo),
                });
                if (!res.ok) throw new Error('Failed to update organization');
                const data = await res.json();
                console.log("Data :", data);
                setOrgInfo(data);
                alert('Organization updated successfully!');
            } catch (error) {
                console.log(error);
                alert('Network error');
            }
        }
    };

    return (
        <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
                <div className="flex justify-between items-center mb-6">
                    <div className="w-full">
                        <button
                            onClick={() => router.back()}
                            className="text-sm text-blue-600 hover:text-blue-500 mb-2 flex items-center"
                        >
                            <span className="mr-1">←</span> Back
                        </button>
                        <h3 className="text-lg font-medium text-gray-900">{orgInfo.name}</h3>
                        <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-3xl">
                            <div>
                                <label className="block text-xs text-gray-500 mb-1">Address</label>
                                <input
                                    type="text"
                                    value={orgInfo.address}
                                    disabled={!editing}
                                    className={`w-full min-w-[300px] px-3 py-2 border border-gray-300 rounded-md ${editing ? 'bg-white' : 'bg-gray-100'} ${editing ? 'text-gray-900' : 'text-gray-500'}`}
                                    onChange={handleChange}
                                    name="address"
                                />
                            </div>
                            <div>
                                <label className="block text-xs text-gray-500 mb-1">Phone</label>
                                <input
                                    type="number"
                                    value={orgInfo.phone ?? ""}
                                    disabled={!editing}
                                    className={`w-full min-w-[300px] px-3 py-2 border border-gray-300 rounded-md ${editing ? 'bg-white' : 'bg-gray-100'} ${editing ? 'text-gray-900' : 'text-gray-500'}`}
                                    onChange={handleChange}
                                    name="phone"
                                />
                            </div>
                            <div>
                                <label className="block text-xs text-gray-500 mb-1">Email</label>
                                <input
                                    type="email"
                                    value={orgInfo.email}
                                    disabled={!editing}
                                    className={`w-full min-w-[300px] px-3 py-2 border border-gray-300 rounded-md ${editing ? 'bg-white' : 'bg-gray-100'} ${editing ? 'text-gray-900' : 'text-gray-500'}`}
                                    onChange={handleChange}
                                    name="email"
                                />
                            </div>
                        </div>
                        <button
                            onClick={handleUpdateLeagueInfo}
                            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            {editing ? 'Update League Information' : 'Edit League Information'}
                        </button>
                    </div>
                </div>
                <div>
                    <div className="flex justify-between items-center mb-4">
                        <h4 className="text-md font-medium text-gray-900">Leagues</h4>
                        <button
                            className="inline-flex items-center px-3 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                            onClick={() => setShowLeagueModal(true)}
                        >
                            <span className="mr-2">➕</span>
                            Create League
                        </button>
                    </div>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {orgLeagues.map((league) => (
                            <LeagueCard
                                key={league.Id}
                                {...league}
                                onSelect={handleLeagueSelect}
                                onScheduleGames={() => handleScheduleGames(league.Id)}
                                onViewSchedule={() => handleViewSchedule(league.Id)}
                            />
                        ))}
                    </div>
                </div>
            </div>
            <LeagueFormModal show={showLeagueModal} onClose={() => setShowLeagueModal(false)} />
        </div>
    );
}
