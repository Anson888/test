interface StatCardProps {
    icon: string;
    label: string;
    value: string | number;
    bgColor?: string;
}

export default function StatCard({ icon, label, value, bgColor = 'bg-blue-500' }: StatCardProps) {
    return (
        <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
                <div className="flex items-center">
                    <div className={`flex-shrink-0 ${bgColor} rounded-md p-3`}>
                        <span className="text-white text-2xl">{icon}</span>
                    </div>
                    <div className="ml-5 w-0 flex-1">
                        <dl>
                            <dt className="text-sm font-medium text-gray-500 truncate">{label}</dt>
                            <dd className="text-3xl font-semibold text-gray-900">{value}</dd>
                        </dl>
                    </div>
                </div>
            </div>
        </div>
    );
}
