interface TeamCardProps {
    id: string;
    name: string;
    playerCount: number;
    wins: number;
    losses: number;
    onSelect: (id: string) => void;
}

export default function TeamCard({
    id,
    name,
    playerCount = 0,
    wins = 0,
    losses = 0,
    onSelect
}: TeamCardProps) {
    return (
        <div
            onClick={() => onSelect(id)}
            className="border rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                    <div className="flex-shrink-0">
                        <span className="text-2xl">⚡</span>
                    </div>
                    <div>
                        <h4 className="text-lg font-medium">{name}</h4>
                        <p className="text-sm text-gray-500">{playerCount} players • {wins}W - {losses}L</p>
                    </div>
                </div>
                <div className="text-sm font-medium">
                    {wins + losses > 0 && (
                        <span className="px-2 py-1 rounded-full bg-blue-100 text-blue-800">
                            {((wins / (wins + losses)) * 100).toFixed(1)}%
                        </span>
                    )}
                </div>
            </div>
            <div className="mt-4 flex space-x-3">
                <button className="text-sm text-blue-600 hover:text-blue-500">
                    View Roster
                </button>
                <button className="text-sm text-gray-600 hover:text-gray-500">
                    Settings
                </button>
            </div>
        </div>
    );
}
