interface LeagueCardProps {
    id: string;
    name: string;
    teamCount: number;
    playerCount: number;
    status: 'active' | 'inactive' | 'completed';
    onSelect: (id: string) => void;
}

export default function LeagueCard({
    id,
    name,
    teamCount = 0,
    playerCount = 0,
    status = 'active',
    onSelect
}: LeagueCardProps) {
    const statusColors = {
        active: 'bg-green-100 text-green-800',
        inactive: 'bg-gray-100 text-gray-800',
        completed: 'bg-blue-100 text-blue-800'
    };

    return (
        <div
            onClick={() => onSelect(id)}
            className="border rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                    <div className="flex-shrink-0">
                        <span className="text-2xl">🏆</span>
                    </div>
                    <div>
                        <h4 className="text-lg font-medium">{name}</h4>
                        <p className="text-sm text-gray-500">{teamCount} teams • {playerCount} players</p>
                    </div>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${statusColors[status]}`}>
                    {status}
                </span>
            </div>
            <div className="mt-4 flex space-x-3">
                <button className="text-sm text-blue-600 hover:text-blue-500">
                    View Details
                </button>
                <button className="text-sm text-gray-600 hover:text-gray-500">
                    Settings
                </button>
            </div>
        </div>
    );
}
