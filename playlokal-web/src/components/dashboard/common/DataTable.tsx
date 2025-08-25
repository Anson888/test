interface DataTableProps<T> {
    data: T[];
    columns: {
        key: keyof T;
        header: string;
        render?: (value: T[keyof T], item: T) => React.ReactNode;
    }[];
    onEdit?: (item: T) => void;
    onDelete?: (item: T) => void;
}

export default function DataTable<T extends { id: string | number }>({
    data,
    columns,
    onEdit,
    onDelete
}: DataTableProps<T>) {
    return (
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        {columns.map(column => (
                            <th
                                key={column.key as string}
                                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                            >
                                {column.header}
                            </th>
                        ))}
                        {(onEdit || onDelete) && <th className="px-6 py-3">Actions</th>}
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {data.map((item) => (
                        <tr key={item.id}>
                            {columns.map(column => (
                                <td
                                    key={`${item.id}-${column.key as string}`}
                                    className="px-6 py-4 whitespace-nowrap"
                                >
                                    {column.render
                                        ? column.render(item[column.key], item)
                                        : String(item[column.key])
                                    }
                                </td>
                            ))}
                            {(onEdit || onDelete) && (
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    {onEdit && (
                                        <button
                                            onClick={() => onEdit(item)}
                                            className="text-blue-600 hover:text-blue-900 mr-4"
                                        >
                                            Edit
                                        </button>
                                    )}
                                    {onDelete && (
                                        <button
                                            onClick={() => onDelete(item)}
                                            className="text-red-600 hover:text-red-900"
                                        >
                                            Delete
                                        </button>
                                    )}
                                </td>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
