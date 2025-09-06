import React, { useState } from "react";
import { initialLeagues } from '@/constants/mockData';

interface SeasonFormProps {
    show: boolean;
    onClose: () => void;
}

const SeasonFormModal: React.FC<SeasonFormProps> = ({ show, onClose }) => {
    const [name, setName] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [leagueId, setLeagueId] = useState("");

    const isEndDateValid = !startDate || !endDate || new Date(endDate) > new Date(startDate);
    const formatDate = (date: string) => date ? new Date(date).toISOString() : "";

    const addSeason = async () => {
        if (!isEndDateValid) return;
        const formattedStartDate = formatDate(startDate);
        const formattedEndDate = formatDate(endDate);
        const payload = {
            name: name,
            startDate: formattedStartDate,
            endDate: formattedEndDate,
            leagueId: 1
        };
        try {
            const res = await fetch(`/api/addSeason`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });
            const data = await res.json();
            if (!res.ok) {
                alert(data.error || 'Season creation failed');
            } else {
                alert('Season created successfully!');
                handleClose();
            }
        } catch (error) {
            alert('Network Error');
        }
    };

    const handleClose = () => {
        setName("");
        setStartDate("");
        setEndDate("");
        setLeagueId("");
        onClose();
    };

    if (!show) return null;

    // Flatten all leagues for dropdown
    const allLeagues = Object.values(initialLeagues).flat();

    return (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-transparent">
            <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
                <h2 className="text-xl font-semibold mb-4">Create New Season</h2>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Season Name</label>
                        <input
                            type="text"
                            placeholder="Season Name"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">League</label>
                        <select
                            value={leagueId}
                            onChange={e => setLeagueId(e.target.value)}
                            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring"
                            required
                        >
                            <option value="" disabled>Select League</option>
                            {allLeagues.map(league => (
                                <option key={league.id} value={league.id}>{league.name}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                        <input
                            type="date"
                            placeholder="Start Date"
                            value={startDate}
                            onChange={e => setStartDate(e.target.value)}
                            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                        <input
                            type="date"
                            placeholder="End Date"
                            value={endDate}
                            onChange={e => setEndDate(e.target.value)}
                            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring"
                        />
                        {!isEndDateValid && (
                            <p className="text-red-600 text-xs mt-1">End date must be after start date.</p>
                        )}
                    </div>
                </div>
                <div className="flex justify-end mt-6 space-x-2">
                    <button
                        onClick={addSeason}
                        className={`bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 ${!isEndDateValid ? 'opacity-50 cursor-not-allowed' : ''}`}
                        disabled={!isEndDateValid}
                    >
                        Create Season
                    </button>
                    <button
                        onClick={handleClose}
                        className="bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SeasonFormModal;