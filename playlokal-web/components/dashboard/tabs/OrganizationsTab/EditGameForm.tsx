interface EditGameFormProps {
    game: {
        id: string;
        round: number;
        homeTeam: string;
        awayTeam: string;
        date: string;
        time: string;
        location: string;
        homeScore?: number;
        awayScore?: number;
    };
    onClose: () => void;
    onSubmit: (gameId: string, updates: {
        date?: string;
        time?: string;
        location?: string;
        homeTeam?: string;
        awayTeam?: string;
        homeScore?: number;
        awayScore?: number;
    }) => void;
}

export default function EditGameForm({
    game,
    onClose,
    onSubmit
}: EditGameFormProps) {
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);

        const updates: any = {};
        const fields = ['date', 'time', 'location', 'homeTeam', 'awayTeam', 'homeScore', 'awayScore'];

        fields.forEach(field => {
            const value = formData.get(field);
            if (value !== null && value !== '') {
                if (field === 'homeScore' || field === 'awayScore') {
                    updates[field] = parseInt(value as string);
                } else {
                    updates[field] = value;
                }
            }
        });

        onSubmit(game.id, updates);
    };

    return (
        <div className="fixed inset-0 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-[500px] shadow-lg rounded-md bg-white">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-medium text-gray-900">Edit Game</h3>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-500"
                    >
                        ✕
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="date" className="block text-sm font-medium text-gray-700">
                                Date
                            </label>
                            <input
                                type="date"
                                name="date"
                                id="date"
                                defaultValue={game.date}
                                required
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label htmlFor="time" className="block text-sm font-medium text-gray-700">
                                Time
                            </label>
                            <input
                                type="time"
                                name="time"
                                id="time"
                                defaultValue={game.time}
                                required
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label htmlFor="homeTeam" className="block text-sm font-medium text-gray-700">
                                Home Team
                            </label>
                            <input
                                type="text"
                                name="homeTeam"
                                id="homeTeam"
                                defaultValue={game.homeTeam}
                                required
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label htmlFor="awayTeam" className="block text-sm font-medium text-gray-700">
                                Away Team
                            </label>
                            <input
                                type="text"
                                name="awayTeam"
                                id="awayTeam"
                                defaultValue={game.awayTeam}
                                required
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label htmlFor="homeScore" className="block text-sm font-medium text-gray-700">
                                Home Score
                            </label>
                            <input
                                type="number"
                                name="homeScore"
                                id="homeScore"
                                defaultValue={game.homeScore}
                                min="0"
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label htmlFor="awayScore" className="block text-sm font-medium text-gray-700">
                                Away Score
                            </label>
                            <input
                                type="number"
                                name="awayScore"
                                id="awayScore"
                                defaultValue={game.awayScore}
                                min="0"
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            />
                        </div>

                        <div className="col-span-2">
                            <label htmlFor="location" className="block text-sm font-medium text-gray-700">
                                Location
                            </label>
                            <input
                                type="text"
                                name="location"
                                id="location"
                                defaultValue={game.location}
                                required
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            />
                        </div>
                    </div>

                    <div className="flex justify-end space-x-3 mt-6">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 border rounded-md text-gray-600 hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        >
                            Save Changes
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
