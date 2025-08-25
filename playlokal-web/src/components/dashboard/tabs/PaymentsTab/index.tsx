'use client';

import DataTable from "../../common/DataTable";

interface Payment {
    id: number;
    playerName: string;
    amount: number;
    status: 'paid' | 'pending' | 'failed';
    paymentDate: string;
    method: string;
}

export default function PaymentsTab() {
    const payments: Payment[] = [
        {
            id: 1,
            playerName: 'John Doe',
            amount: 1000,
            status: 'paid',
            paymentDate: '2025-08-09',
            method: 'GCash'
        },
        {
            id: 2,
            playerName: 'Jane Smith',
            amount: 1000,
            status: 'pending',
            paymentDate: '2025-08-10',
            method: 'PayMaya'
        },
    ];

    const columns: {
        key: keyof Payment;
        header: string;
        render?: (value: Payment[keyof Payment], item: Payment) => React.ReactNode;
    }[] = [
            { key: 'playerName', header: 'Player Name' },
            {
                key: 'amount',
                header: 'Amount',
                render: (value, _item) => `₱${(value as number).toLocaleString()}`
            },
            {
                key: 'status',
                header: 'Status',
                render: (value, _item) => (
                    <span className={`px-2 py-1 text-xs rounded-full ${value === 'paid' ? 'bg-green-100 text-green-800' :
                        value === 'failed' ? 'bg-red-100 text-red-800' :
                            'bg-yellow-100 text-yellow-800'
                        }`}>
                        {value}
                    </span>
                )
            },
            { key: 'paymentDate', header: 'Date' },
            { key: 'method', header: 'Payment Method' },
        ];

    const handleEdit = (payment: Payment) => {
        console.log('Edit payment:', payment);
    };

    const handleDelete = (payment: Payment) => {
        console.log('Delete payment:', payment);
    };

    return (
        <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h3 className="text-lg font-medium text-gray-900">Payment Management</h3>
                        <p className="mt-1 text-sm text-gray-500">
                            Track and manage all payment transactions
                        </p>
                    </div>
                    <div className="space-x-3">
                        <button className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                            Export
                        </button>
                        <button className="inline-flex items-center px-3 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
                            <span className="mr-2">➕</span>
                            Record Payment
                        </button>
                    </div>
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 mb-6">
                    <div className="bg-green-50 p-4 rounded-lg">
                        <h4 className="text-sm font-medium text-green-800">Total Paid</h4>
                        <p className="mt-1 text-2xl font-semibold text-green-900">₱25,000</p>
                    </div>
                    <div className="bg-yellow-50 p-4 rounded-lg">
                        <h4 className="text-sm font-medium text-yellow-800">Pending</h4>
                        <p className="mt-1 text-2xl font-semibold text-yellow-900">₱5,000</p>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg">
                        <h4 className="text-sm font-medium text-blue-800">Total Transactions</h4>
                        <p className="mt-1 text-2xl font-semibold text-blue-900">30</p>
                    </div>
                </div>

                <DataTable
                    data={payments}
                    columns={columns}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
            </div>
        </div>
    );
}
