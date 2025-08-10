'use client';

import DataTable from "../../common/DataTable";


interface Registration {
    id: number;
    playerName: string;
    team: string;
    status: 'pending' | 'approved' | 'rejected';
    registeredAt: string;
}

export default function RegistrationsTab() {
    const registrations: Registration[] = [
        {
            id: 1,
            playerName: 'John Doe',
            team: 'Team Alpha',
            status: 'pending',
            registeredAt: '2025-08-09'
        },
        {
            id: 2,
            playerName: 'Jane Smith',
            team: 'Team Beta',
            status: 'approved',
            registeredAt: '2025-08-10'
        },
    ];

    const columns: {
        key: keyof Registration;
        header: string;
        render?: (value: Registration[keyof Registration], item: Registration) => React.ReactNode;
    }[] = [
            { key: 'playerName', header: 'Player Name' },
            { key: 'team', header: 'Team' },
            {
                key: 'status',
                header: 'Status',
                render: (value, _item) => (
                    <span className={`px-2 py-1 text-xs rounded-full ${value === 'approved' ? 'bg-green-100 text-green-800' :
                        value === 'rejected' ? 'bg-red-100 text-red-800' :
                            'bg-yellow-100 text-yellow-800'
                        }`}>
                        {value}
                    </span>
                )
            },
            { key: 'registeredAt', header: 'Registered' },
        ];

    const handleEdit = (registration: Registration) => {
        console.log('Edit registration:', registration);
    };

    const handleDelete = (registration: Registration) => {
        console.log('Delete registration:', registration);
    };

    return (
        <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-medium text-gray-900">Registration Management</h3>
                    <div className="space-x-3">
                        <button className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                            Export
                        </button>
                        <button className="inline-flex items-center px-3 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
                            <span className="mr-2">➕</span>
                            New Registration
                        </button>
                    </div>
                </div>
                <DataTable
                    data={registrations}
                    columns={columns}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
            </div>
        </div>
    );
}
