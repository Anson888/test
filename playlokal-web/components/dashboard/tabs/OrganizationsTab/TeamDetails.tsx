interface TeamMember {
    id: string;
    name: string;
    role: 'player' | 'coach' | 'manager';
    number?: string;
    position?: string;
    status: 'active' | 'injured' | 'inactive';
}

interface TeamDetailsProps {
    id: string;
    name: string;
    members: TeamMember[];
    onBack: () => void;
}

export default function TeamDetails({
    id,
    name,
    members,
    onBack
}: TeamDetailsProps) {
    const players = members.filter(m => m.role === 'player');
    const staff = members.filter(m => m.role !== 'player');

    const statusColors = {
        active: 'bg-green-100 text-green-800',
        injured: 'bg-red-100 text-red-800',
        inactive: 'bg-gray-100 text-gray-800'
    };

    return (
        <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <button
                            onClick={onBack}
                            className="text-sm text-blue-600 hover:text-blue-500 mb-2 flex items-center"
                        >
                            <span className="mr-1">←</span> Back to Teams
                        </button>
                        <h3 className="text-lg font-medium text-gray-900">{name}</h3>
                    </div>
                    <button className="inline-flex items-center px-3 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
                        <span className="mr-2">➕</span>
                        Add Member
                    </button>
                </div>

                {/* Staff Section */}
                {staff.length > 0 && (
                    <div className="mb-8">
                        <h4 className="text-lg font-medium text-gray-900 mb-4">Staff</h4>
                        <div className="bg-white overflow-hidden">
                            <ul className="divide-y divide-gray-200">
                                {staff.map(member => (
                                    <li key={member.id} className="py-4 flex items-center justify-between">
                                        <div className="flex items-center">
                                            <div className="ml-3">
                                                <p className="text-sm font-medium text-gray-900">{member.name}</p>
                                                <p className="text-sm text-gray-500 capitalize">{member.role}</p>
                                            </div>
                                        </div>
                                        <span className={`px-2 py-1 text-xs rounded-full ${statusColors[member.status]}`}>
                                            {member.status}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                )}

                {/* Players Section */}
                <div>
                    <h4 className="text-lg font-medium text-gray-900 mb-4">Players</h4>
                    <div className="overflow-hidden">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Number
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Name
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Position
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Status
                                    </th>
                                    <th scope="col" className="relative px-6 py-3">
                                        <span className="sr-only">Actions</span>
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {players.map(player => (
                                    <tr key={player.id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                            {player.number || '-'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {player.name}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {player.position || '-'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 py-1 text-xs rounded-full ${statusColors[player.status]}`}>
                                                {player.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <button className="text-blue-600 hover:text-blue-900">
                                                Edit
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
