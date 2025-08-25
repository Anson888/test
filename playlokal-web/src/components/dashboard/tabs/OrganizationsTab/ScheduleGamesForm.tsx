interface ScheduleGamesFormProps {
    leagueId: string;
    onClose: () => void;
    onSubmit: (scheduleData: {
        startDate: string;
        gamesPerMatchup: number;
        frequency: 'weekly' | 'biweekly' | 'monthly';
        location: string;
        gameLength: number;
        defaultStartTime: string;
        daysOfWeek: string[];
        breakBetweenGames: number;
    }) => void;
}

export default function ScheduleGamesForm({
    leagueId,
    onClose,
    onSubmit
}: ScheduleGamesFormProps) {
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);

        const daysOfWeek = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
            .filter(day => formData.get(day) === 'true');

        onSubmit({
            startDate: formData.get('startDate') as string,
            gamesPerMatchup: parseInt(formData.get('gamesPerMatchup') as string),
            frequency: formData.get('frequency') as 'weekly' | 'biweekly' | 'monthly',
            location: formData.get('location') as string,
            gameLength: parseInt(formData.get('gameLength') as string),
            defaultStartTime: formData.get('defaultStartTime') as string,
            daysOfWeek,
            breakBetweenGames: parseInt(formData.get('breakBetweenGames') as string),
        });
    };

    return (
        <div className="fixed inset-0 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-[600px] shadow-lg rounded-md bg-white">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-medium text-gray-900">Schedule Games</h3>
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
                            <label htmlFor="startDate" className="block text-sm font-medium text-gray-700">
                                Start Date
                            </label>
                            <input
                                type="date"
                                name="startDate"
                                id="startDate"
                                required
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label htmlFor="gamesPerMatchup" className="block text-sm font-medium text-gray-700">
                                Games per Matchup
                            </label>
                            <input
                                type="number"
                                name="gamesPerMatchup"
                                id="gamesPerMatchup"
                                min="1"
                                defaultValue="1"
                                required
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label htmlFor="frequency" className="block text-sm font-medium text-gray-700">
                                Frequency
                            </label>
                            <select
                                name="frequency"
                                id="frequency"
                                defaultValue="weekly"
                                required
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            >
                                <option value="weekly">Weekly</option>
                                <option value="biweekly">Bi-weekly</option>
                                <option value="monthly">Monthly</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="location" className="block text-sm font-medium text-gray-700">
                                Default Location
                            </label>
                            <input
                                type="text"
                                name="location"
                                id="location"
                                required
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                placeholder="e.g., Main Court"
                            />
                        </div>

                        <div>
                            <label htmlFor="gameLength" className="block text-sm font-medium text-gray-700">
                                Game Length (minutes)
                            </label>
                            <input
                                type="number"
                                name="gameLength"
                                id="gameLength"
                                min="30"
                                defaultValue="60"
                                required
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label htmlFor="defaultStartTime" className="block text-sm font-medium text-gray-700">
                                Default Start Time
                            </label>
                            <input
                                type="time"
                                name="defaultStartTime"
                                id="defaultStartTime"
                                defaultValue="18:00"
                                required
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label htmlFor="breakBetweenGames" className="block text-sm font-medium text-gray-700">
                                Break Between Games (minutes)
                            </label>
                            <input
                                type="number"
                                name="breakBetweenGames"
                                id="breakBetweenGames"
                                min="0"
                                defaultValue="15"
                                required
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Game Days
                        </label>
                        <div className="grid grid-cols-7 gap-2">
                            {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => (
                                <label key={day} className="inline-flex items-center">
                                    <input
                                        type="checkbox"
                                        name={day.toLowerCase()}
                                        className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                    />
                                    <span className="ml-2 text-sm text-gray-600">{day.slice(0, 3)}</span>
                                </label>
                            ))}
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
                            Generate Schedule
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
