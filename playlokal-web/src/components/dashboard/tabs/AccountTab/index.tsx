'use client';

import { useSession } from 'next-auth/react';

export default function AccountTab() {
    const { data: session } = useSession();

    return (
        <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
                <h3 className="text-lg font-medium text-gray-900">Account Settings</h3>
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
                        <label className="block text-sm font-medium text-gray-700">Name</label>
                        <input
                            type="text"
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            defaultValue={session?.user?.name || ''}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email</label>
                        <input
                            type="email"
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            defaultValue={session?.user?.email || ''}
                        />
                    </div>
                    <div className="flex justify-end">
                        <button className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
                            Save Changes
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
