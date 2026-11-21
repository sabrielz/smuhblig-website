import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export interface Column<T = any> {
    key: string;
    label: string;
    render?: (item: T) => ReactNode;
    sortable?: boolean;
    width?: string;
}

export interface TableProps<T = any> {
    columns: Column<T>[];
    data: T[];
    isLoading?: boolean;
    className?: string;
}

export function Table<T = any>({
    columns,
    data,
    isLoading = false,
    className,
}: TableProps<T>) {
    return (
        <div className={className}>
            {/* Desktop View */}
            <div
                className={cn(
                    'hidden md:block bg-white rounded-xl border border-neutral-200 overflow-hidden'
                )}
            >
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-neutral-50 border-b border-neutral-200">
                            {columns.map((col) => (
                                <th
                                    key={col.key}
                                    className="px-6 py-4 text-sm font-semibold text-neutral-700 whitespace-nowrap"
                                    style={{ width: col.width }}
                                >
                                    {col.label}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {isLoading ? (
                            <SkeletonTable columns={columns.length} rows={5} />
                        ) : data.length > 0 ? (
                            data.map((item, rowIndex) => (
                                <motion.tr
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                        duration: 0.25,
                                        delay: rowIndex * 0.03,
                                        ease: 'easeOut',
                                    }}
                                    key={rowIndex}
                                    className="border-b border-neutral-100 hover:bg-neutral-50/80 transition-colors duration-150 last:border-b-0 group"
                                >
                                    {columns.map((col) => (
                                        <td
                                            key={col.key}
                                            className="px-6 py-4 text-sm text-neutral-700"
                                        >
                                            {col.render
                                                ? col.render(item)
                                                : (item as any)[col.key]}
                                        </td>
                                    ))}
                                </motion.tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan={columns.length}
                                    className="px-6 py-8 text-center text-sm text-neutral-500"
                                >
                                    Tidak ada data.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
            </div>

            {/* Mobile View */}
            <div className="block md:hidden space-y-4">
                {isLoading ? (
                    <SkeletonCards rows={5} />
                ) : data.length > 0 ? (
                    data.map((item, rowIndex) => (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.2, delay: rowIndex * 0.05 }}
                            key={rowIndex}
                            className="bg-white rounded-xl border border-neutral-200 p-4 shadow-sm flex flex-col gap-3"
                        >
                            {columns.map((col) => {
                                const isAction = col.label.toLowerCase().includes('aksi');
                                if (isAction) {
                                    return (
                                        <div key={col.key} className="pt-3 mt-1 border-t border-neutral-100 flex justify-end">
                                            {col.render ? col.render(item) : (item as any)[col.key]}
                                        </div>
                                    );
                                }

                                return (
                                    <div key={col.key} className="flex flex-col gap-1">
                                        <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">{col.label}</span>
                                        <div className="text-sm text-neutral-900 break-words">
                                            {col.render ? col.render(item) : (item as any)[col.key]}
                                        </div>
                                    </div>
                                );
                            })}
                        </motion.div>
                    ))
                ) : (
                    <div className="bg-white rounded-xl border border-neutral-200 p-8 text-center text-sm text-neutral-500">
                        Tidak ada data.
                    </div>
                )}
            </div>
        </div>
    );
}

function SkeletonCards({ rows }: { rows: number }) {
    return (
        <>
            {Array.from({ length: rows }).map((_, rowIndex) => (
                <div key={rowIndex} className="bg-white rounded-xl border border-neutral-200 p-4 shadow-sm flex flex-col gap-3 animate-pulse">
                    <div className="flex flex-col gap-1">
                        <div className="h-3 w-20 bg-neutral-200 rounded"></div>
                        <div className="h-4 w-full bg-neutral-200 rounded"></div>
                    </div>
                    <div className="flex flex-col gap-1">
                        <div className="h-3 w-16 bg-neutral-200 rounded"></div>
                        <div className="h-4 w-3/4 bg-neutral-200 rounded"></div>
                    </div>
                    <div className="pt-3 mt-1 border-t border-neutral-100 flex justify-end">
                        <div className="h-8 w-16 bg-neutral-200 rounded"></div>
                    </div>
                </div>
            ))}
        </>
    );
}

function SkeletonTable({ columns, rows }: { columns: number; rows: number }) {
    return (
        <>
            {Array.from({ length: rows }).map((_, rowIndex) => (
                <tr
                    key={rowIndex}
                    className="border-b border-neutral-100 last:border-b-0 animate-pulse"
                >
                    {Array.from({ length: columns }).map((_, colIndex) => (
                        <td key={colIndex} className="px-6 py-4">
                            <div className="h-4 bg-neutral-200 rounded w-3/4"></div>
                        </td>
                    ))}
                </tr>
            ))}
        </>
    );
}
