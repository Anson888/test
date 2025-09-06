import React, { useState } from "react";

interface LeagueFormProps {
    show: boolean;
    onClose: () => void;
}

const LeagueFormModal: React.FC<LeagueFormProps> = ({ show, onClose }) => {
    const [name, setName] = useState("");

    const addLeague = async () => {
        console.log("League Name:", name);
        const payload = { name: name, organizationId: 1 };
        try {
            const res = await fetch(`/api/addLeague`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });
            const data = await res.json();
            if (!res.ok) {
                alert(data.error || 'League creation failed');
            } else {
                alert('League created successfully!');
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

    return (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-transparent">
            <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
                <h2 className="text-xl font-semibold mb-4">Create New League</h2>
                <div className="space-y-4">
                    <input
                        type="text"
                        placeholder="League Name"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        className="w-full px-3 py-2 border rounded focus:outline-none focus:ring"
                    />
                </div>
                <div className="flex justify-end mt-6 space-x-2">
                    <button
                        onClick={addLeague}
                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                    >
                        Create League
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

export default LeagueFormModal;