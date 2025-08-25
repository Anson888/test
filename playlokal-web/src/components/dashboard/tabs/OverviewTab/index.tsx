'use client';

import StatCard from './StatCard';

export default function OverviewTab() {
    const stats = [
        { icon: '👥', label: 'Total Users', value: '2,453', bgColor: 'bg-blue-500' },
        { icon: '🏆', label: 'Active Teams', value: '128', bgColor: 'bg-green-500' },
        { icon: '📝', label: 'Pending Registrations', value: '45', bgColor: 'bg-purple-500' },
    ];

    return (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {stats.map((stat, index) => (
                <StatCard key={index} {...stat} />
            ))}
        </div>
    );
}
