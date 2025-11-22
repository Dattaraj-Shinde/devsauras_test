'use client'

import { useState, useMemo } from 'react'
import { ChevronLeft, ChevronRight, MoreHorizontal, Edit2, Trash2, Eye, ArrowUpDown, Search } from 'lucide-react'

const Table = ({ columns, data, onEdit, onDelete, onView, isLoading }) => {
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' })
    const [filterText, setFilterText] = useState('')
    const [currentPage, setCurrentPage] = useState(1)
    const itemsPerPage = 10

    // Handle Sorting
    const handleSort = (key) => {
        let direction = 'asc'
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc'
        }
        setSortConfig({ key, direction })
    }

    // Filter and Sort Data
    const filteredAndSortedData = useMemo(() => {
        let processedData = [...data]

        // Filter
        if (filterText) {
            processedData = processedData.filter((item) =>
                Object.values(item).some((val) =>
                    String(val).toLowerCase().includes(filterText.toLowerCase())
                )
            )
        }

        // Sort
        if (sortConfig.key) {
            processedData.sort((a, b) => {
                const aValue = a[sortConfig.key]
                const bValue = b[sortConfig.key]

                if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1
                if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1
                return 0
            })
        }

        return processedData
    }, [data, filterText, sortConfig])

    // Pagination
    const totalPages = Math.ceil(filteredAndSortedData.length / itemsPerPage)
    const paginatedData = filteredAndSortedData.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    )

    if (isLoading) {
        return (
            <div className="w-full rounded-2xl bg-white p-6 shadow-soft">
                <div className="flex h-64 items-center justify-center">
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary-500 border-t-transparent"></div>
                </div>
            </div>
        )
    }

    return (
        <div className="w-full overflow-hidden rounded-2xl bg-white shadow-soft">
            {/* Filter Bar */}
            <div className="border-b border-surface-100 p-4">
                <div className="relative max-w-sm">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
                    <input
                        type="text"
                        placeholder="Search..."
                        value={filterText}
                        onChange={(e) => setFilterText(e.target.value)}
                        className="w-full rounded-xl border border-surface-200 bg-surface-50 py-2 pl-10 pr-4 text-sm text-surface-900 placeholder-surface-400 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                    />
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead>
                        <tr className="border-b border-surface-100 bg-surface-50/50 text-surface-500">
                            {columns.map((col, index) => (
                                <th
                                    key={index}
                                    className="cursor-pointer px-6 py-4 font-medium hover:text-surface-700"
                                    onClick={() => col.accessor && handleSort(col.accessor)}
                                >
                                    <div className="flex items-center gap-2">
                                        {col.header}
                                        {col.accessor && <ArrowUpDown className="h-3 w-3" />}
                                    </div>
                                </th>
                            ))}
                            <th className="px-6 py-4 font-medium text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-surface-100">
                        {paginatedData.length > 0 ? (
                            paginatedData.map((row, rowIndex) => (
                                <tr key={rowIndex} className="group hover:bg-surface-50/50 transition-colors">
                                    {columns.map((col, colIndex) => (
                                        <td key={colIndex} className="px-6 py-4 text-surface-900">
                                            {col.render ? col.render(row) : row[col.accessor]}
                                        </td>
                                    ))}
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                                            {onView && (
                                                <button
                                                    onClick={() => onView(row)}
                                                    className="rounded-lg p-2 text-surface-400 hover:bg-primary-50 hover:text-primary-600"
                                                    title="View Details"
                                                >
                                                    <Eye className="h-4 w-4" />
                                                </button>
                                            )}
                                            {onEdit && (
                                                <button
                                                    onClick={() => onEdit(row)}
                                                    className="rounded-lg p-2 text-surface-400 hover:bg-primary-50 hover:text-primary-600"
                                                    title="Edit"
                                                >
                                                    <Edit2 className="h-4 w-4" />
                                                </button>
                                            )}
                                            {onDelete && (
                                                <button
                                                    onClick={() => onDelete(row)}
                                                    className="rounded-lg p-2 text-surface-400 hover:bg-red-50 hover:text-red-600"
                                                    title="Delete"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={columns.length + 1} className="px-6 py-12 text-center text-surface-500">
                                    No data found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between border-t border-surface-100 px-6 py-4">
                <p className="text-xs text-surface-500">
                    Showing {Math.min((currentPage - 1) * itemsPerPage + 1, filteredAndSortedData.length)} to {Math.min(currentPage * itemsPerPage, filteredAndSortedData.length)} of {filteredAndSortedData.length} entries
                </p>
                <div className="flex gap-2">
                    <button
                        onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                        disabled={currentPage === 1}
                        className="rounded-lg border border-surface-200 p-2 text-surface-500 hover:bg-surface-50 disabled:opacity-50"
                    >
                        <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                        onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                        disabled={currentPage === totalPages}
                        className="rounded-lg border border-surface-200 p-2 text-surface-500 hover:bg-surface-50 disabled:opacity-50"
                    >
                        <ChevronRight className="h-4 w-4" />
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Table
