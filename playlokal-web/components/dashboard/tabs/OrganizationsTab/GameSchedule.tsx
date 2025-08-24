interface Game {
    id: string;
    round: number;
    homeTeam: string;
    awayTeam: string;
    date: string;
    time: string;
    location: string;
    homeScore?: number;
    awayScore?: number;
}

interface GameScheduleProps {
    leagueId: string;
    games: Game[];
    onEditGame: (gameId: string) => void;
}

export default function GameSchedule({
    leagueId,
    games,
    onEditGame
}: GameScheduleProps) {
    // Group games by round
    const gamesByRound = games.reduce((acc, game) => {
        if (!acc[game.round]) {
            acc[game.round] = [];
        }
        acc[game.round].push(game);
        return acc;
    }, {} as Record<number, Game[]>);

    const rounds = Object.keys(gamesByRound).map(Number).sort((a, b) => a - b);

    return (
        <div className="space-y-8">
            {rounds.map(round => (
                <div key={round} className="bg-white rounded-lg shadow">
                    <div className="px-4 py-5 border-b border-gray-200 sm:px-6">
                        <h3 className="text-lg font-medium text-gray-900">
                            Round {round}
                        </h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Date & Time
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Teams
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Location
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Score
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {gamesByRound[round].map(game => (
                                    <tr key={game.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            <div>{new Date(game.date).toLocaleDateString()}</div>
                                            <div className="text-gray-500">{game.time}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            <div>{game.homeTeam}</div>
                                            <div className="text-gray-500">vs</div>
                                            <div>{game.awayTeam}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {game.location}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {game.homeScore !== undefined && game.awayScore !== undefined ? (
                                                <span className="font-medium">
                                                    {game.homeScore} - {game.awayScore}
                                                </span>
                                            ) : (
                                                <span className="text-gray-500">Not played</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <button
                                                onClick={() => onEditGame(game.id)}
                                                className="text-blue-600 hover:text-blue-900"
                                            >
                                                Edit
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            ))}
        </div>
    );
}
