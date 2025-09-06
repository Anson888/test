"use client";
import SeasonFormModal from '@/components/SeasonFormModal';
import Link from 'next/link';
import { useState } from 'react';

// Mock data for demonstration
const seasons = [
    {
        id: 's1',
        name: 'Summer 2025',
        leagueId: 'l1',
        leagueName: 'Summer Basketball League',
        startDate: '2025-06-01',
        endDate: '2025-08-31',
        standings: [
            { team: 'Dragons', wins: 3, losses: 1 },
            { team: 'Phoenix', wins: 2, losses: 2 },
            { team: 'Knights', wins: 2, losses: 2 },
            { team: 'Warriors', wins: 1, losses: 3 },
        ],
    },
    {
        id: 's2',
        name: 'Winter 2025',
        leagueId: 'l2',
        leagueName: 'Winter Basketball League',
        startDate: '2025-09-01',
        endDate: '2025-12-15',
        standings: [
            { team: 'Lions', wins: 3, losses: 0 },
            { team: 'Eagles', wins: 2, losses: 1 },
            { team: 'Hawks', wins: 1, losses: 2 },
        ],
    },
];

export default function SeasonsPage() {
    const [showSeasonModal, setShowSeasonModal] = useState(false);
    return (
        <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
                <div className="flex justify-between items-center mb-4 p-1">
                    <h3 className="text-lg font-medium text-gray-900">Seasons</h3>
                    <button
                        onClick={() => setShowSeasonModal(true)}
                        className="inline-flex items-center px-3 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                    >
                        <span className="mr-2">➕</span>
                        Add Season
                    </button>
                </div>
                <div className="space-y-8">
                    {seasons.map((season) => (
                        <div key={season.id} className="border rounded-lg p-4">
                            <div className="flex justify-between items-center mb-2">
                                <div>
                                    <h4 className="text-md font-semibold text-blue-700">{season.name}</h4>
                                    <p className="text-sm text-gray-500">League: {season.leagueName}</p>
                                    <p className="text-sm text-gray-500">{season.startDate} - {season.endDate}</p>
                                </div>
                                <Link
                                    href={`/dashboard/schedule/org1/${season.leagueId}`}
                                    className="text-blue-600 hover:underline text-sm font-medium"
                                >
                                    View Schedule
                                </Link>
                            </div>
                            <div>
                                <h5 className="text-sm font-medium text-gray-700 mb-2">Standings</h5>
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Team</th>
                                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Wins</th>
                                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Losses</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {season.standings.map((row) => (
                                            <tr key={row.team}>
                                                <td className="px-4 py-2 text-sm text-gray-900">{row.team}</td>
                                                <td className="px-4 py-2 text-sm text-green-700">{row.wins}</td>
                                                <td className="px-4 py-2 text-sm text-red-700">{row.losses}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <SeasonFormModal show={showSeasonModal} onClose={() => setShowSeasonModal(false)} />
        </div>
    );
}
