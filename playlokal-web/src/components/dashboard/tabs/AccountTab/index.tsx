'use client';

import { useSession } from 'next-auth/react';
import { useState } from 'react';

export default function AccountTab() {
    const { data: session } = useSession();
    console.log(session);

    const [editing, setEditing] = useState(false);
    const [firstName, setFirstName] = useState(session?.user?.firstName || '');
    const [lastName, setLastName] = useState(session?.user?.lastName || '');
    const [email, setEmail] = useState(session?.user?.email || '');
    const [password, setPassword] = useState('');

    const handleSubmit = async () => {
        try {
            const res = await fetch(`/api/updateUser?id=${session?.user?.id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    firstName,
                    lastName,
                    email,
                    password,
                }),
            });
            const data = await res.json();
            if (!res.ok) {
                alert(data.error || 'Update failed');
            } else {
                alert('Account updated!');
                setEditing(false);
            }
        } catch (err) {
            console.log(err);
            alert('Network error');
        }
    };

    return (
        <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
                <div className="flex justify-between items-center">
                    <h3 className="text-lg font-medium text-gray-900">Account Settings</h3>
                    <button
                        type="button"
                        className={`inline-flex items-center px-3 py-1 border border-transparent shadow-sm text-sm font-medium rounded-md text-white ${editing ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'}`}
                        onClick={() => setEditing(true)}
                        disabled={editing}
                    >
                        Edit
                    </button>
                </div>
                <div className="mt-5 space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Profile Picture</label>
                        <div className="mt-1 flex items-center space-x-5">
                            <div className="flex-shrink-0">
                                <img
                                    className="h-16 w-16 rounded-full"
                                    src={session?.user?.image || 'https://via.placeholder.com/64'}
                                    alt="Profile"
                                />
                            </div>
                            <button className="px-3 py-2 text-sm text-blue-600 hover:text-blue-500">
                                Change
                            </button>
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">First Name</label>
                        <input
                            type="text"
                            className={`mt-1 block w-full rounded-md shadow-sm ${editing
                                ? 'border-blue-500 bg-white focus:border-blue-500 focus:ring-blue-500'
                                : 'border-gray-300 bg-gray-100 cursor-not-allowed'
                                }`}
                            value={firstName}
                            onChange={e => setFirstName(e.target.value)}
                            disabled={!editing}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Last Name</label>
                        <input
                            type="text"
                            className={`mt-1 block w-full rounded-md shadow-sm ${editing
                                ? 'border-blue-500 bg-white focus:border-blue-500 focus:ring-blue-500'
                                : 'border-gray-300 bg-gray-100 cursor-not-allowed'
                                }`}
                            value={lastName}
                            onChange={e => setLastName(e.target.value)}
                            disabled={!editing}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email</label>
                        <input
                            type="email"
                            className={`mt-1 block w-full rounded-md shadow-sm ${editing
                                ? 'border-blue-500 bg-white focus:border-blue-500 focus:ring-blue-500'
                                : 'border-gray-300 bg-gray-100 cursor-not-allowed'
                                }`}
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            disabled={!editing}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Password</label>
                        <input
                            type="password"
                            className={`mt-1 block w-full rounded-md shadow-sm ${editing ? 'border-blue-500 bg-white focus:border-blue-500 focus:ring-blue-500' : 'border-gray-300 bg-gray-100 cursor-not-allowed'}`}
                            placeholder="••••••••"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            disabled={!editing}
                        />
                    </div>
                    <div className="flex justify-end flex-row gap-4">
                        <button
                            className={`inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white ${editing ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-300 cursor-not-allowed'}`}
                            disabled={!editing}
                            onClick={handleSubmit}
                        >
                            Save Changes
                        </button>
                        <button
                            className={`inline-flex items-center padding px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white ${editing ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-300 cursor-not-allowed'}`}
                            disabled={!editing}
                            onClick={() => { setEditing(false) }}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
