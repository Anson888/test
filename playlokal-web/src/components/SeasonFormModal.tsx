import React, { useState } from "react";

interface SeasonFormProps {
    show: boolean;
    onClose: () => void;
}

const SeasonFormModal: React.FC<SeasonFormProps> = ({ show, onClose }) => {
    const [name, setName] = useState("");
    const [year, setYear] = useState("");
    const [notes, setNotes] = useState("");

    const addSeason = () => {
        console.log("Season Name:", name);
        console.log("Year:", year);
        console.log("Notes:", notes);
    };

    const handleClose = () => {
        setName("");
        setYear("");
        setNotes("");
        onClose();
    };

    if (!show) return null;

    return (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-30">
            <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
                <h2 className="text-xl font-semibold mb-4">Create New Season</h2>
                <div className="space-y-4">
                    <input
                        type="text"
                        placeholder="Season Name"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        className="w-full px-3 py-2 border rounded focus:outline-none focus:ring"
                    />
                    <input
                        type="text"
                        placeholder="Year"
                        value={year}
                        onChange={e => setYear(e.target.value)}
                        className="w-full px-3 py-2 border rounded focus:outline-none focus:ring"
                    />
                    <input
                        type="text"
                        placeholder="Notes"
                        value={notes}
                        onChange={e => setNotes(e.target.value)}
                        className="w-full px-3 py-2 border rounded focus:outline-none focus:ring"
                    />
                </div>
                <div className="flex justify-end mt-6 space-x-2">
                    <button
                        onClick={addSeason}
                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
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