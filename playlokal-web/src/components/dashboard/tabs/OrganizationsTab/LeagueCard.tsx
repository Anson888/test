interface LeagueCardProps {
    id: string;
    name: string;
    teamCount: number;
    playerCount: number;
    status: 'active' | 'inactive' | 'completed';
    onSelect: (id: string) => void;
    onScheduleGames?: (id: string) => void;
    onViewSchedule?: (id: string) => void;
}

export default function LeagueCard({
    id,
    name,
    teamCount = 0,
    playerCount = 0,
    status = 'active',
    onSelect,
    onScheduleGames,
    onViewSchedule
}: LeagueCardProps) {
    const statusColors = {
        active: 'bg-green-100 text-green-800',
        inactive: 'bg-gray-100 text-gray-800',
        completed: 'bg-blue-100 text-blue-800'
    };

    return (
        <div
            onClick={() => console.log(id)}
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
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onSelect(id);
                    }}
                    className="text-sm text-blue-600 hover:text-blue-500"
                >
                    View Details
                </button>
                {onScheduleGames && (
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onScheduleGames(id);
                        }}
                        className="text-sm text-green-600 hover:text-green-500"
                    >
                        Schedule Games
                    </button>
                )}
                {onViewSchedule && (
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onViewSchedule(id);
                        }}
                        className="text-sm text-purple-600 hover:text-purple-500"
                    >
                        View Schedule
                    </button>
                )}
            </div>
        </div>
    );
}
