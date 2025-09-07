import React, { useState } from "react";
import { initialLeagues } from '@/constants/mockData';

interface TeamFormProps {
    show: boolean;
    onClose: () => void;
}

const TeamFormModal: React.FC<TeamFormProps> = ({ show, onClose }) => {
    const [name, setName] = useState("");

    const formatDate = (date: string) => date ? new Date(date).toISOString() : "";

    const addTeam = async () => {
        const payload = {
            name: name,
        };
        try {
            const res = await fetch(`/api/addTeam`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });
            const data = await res.json();
            if (!res.ok) {
                alert(data.error || 'Team creation failed');
            } else {
                alert('Team created successfully!');
                handleClose();
            }
        } catch (error) {
            alert('Network Error');
        }
    };

    const handleClose = () => {
        setName("");
        onClose();
    };

    if (!show) return null;

    // Flatten all leagues for dropdown
    const allLeagues = Object.values(initialLeagues).flat();

    return (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-transparent">
            <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
                <h2 className="text-xl font-semibold mb-4">Create New Team</h2>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Team Name</label>
                        <input
                            type="text"
                            placeholder="Team Name"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring"
                        />
                    </div>
                </div>
                <div className="flex justify-end mt-6 space-x-2">
                    <button
                        onClick={addTeam}
                        className={`bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700`}
                    >
                        Create Team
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

export default TeamFormModal;