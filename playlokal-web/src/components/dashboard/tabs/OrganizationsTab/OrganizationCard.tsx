interface OrganizationCardProps {
    id: string;
    name: string;
    leagueCount: number;
    memberCount: number;
    onSelect: (id: string) => void;
}

export default function OrganizationCard({
    id,
    name,
    leagueCount = 0,
    memberCount = 0,
    onSelect
}: OrganizationCardProps) {
    return (
        <div
            onClick={() => onSelect(id)}
            className="border rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
        >
            <div className="flex items-center space-x-3">
                <div className="flex-shrink-0">
                    <span className="text-2xl">🏢</span>
                </div>
                <div>
                    <h4 className="text-lg font-medium">{name}</h4>
                    <p className="text-sm text-gray-500">{leagueCount} leagues • {memberCount} members</p>
                </div>
            </div>
            <div className="mt-4 flex space-x-3">
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        // Add your manage logic here
                    }}
                    className="text-sm text-blue-600 hover:text-blue-500"
                >
                    Manage
                </button>
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        // Add your settings logic here
                    }}
                    className="text-sm text-gray-600 hover:text-gray-500"
                >
                    Settings
                </button>
            </div>
        </div>
    );
}
