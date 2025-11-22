'use client'

import { ArrowUpRight, ArrowDownRight } from 'lucide-react'

const StatCard = ({ title, value, trend, trendValue, icon: Icon, color }) => {
    const isPositive = trend === 'up'

    const colorStyles = {
        blue: 'bg-blue-50 text-blue-600',
        purple: 'bg-purple-50 text-purple-600',
        green: 'bg-green-50 text-green-600',
        orange: 'bg-orange-50 text-orange-600',
    }

    return (
        <div className="rounded-2xl bg-white p-6 shadow-soft transition-all hover:shadow-medium">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm font-medium text-surface-500">{title}</p>
                    <h3 className="mt-2 text-3xl font-bold text-surface-900">{value}</h3>
                </div>
                <div className={`rounded-xl p-3 ${colorStyles[color] || 'bg-surface-100 text-surface-600'}`}>
                    <Icon className="h-6 w-6" />
                </div>
            </div>

            <div className="mt-4 flex items-center gap-2">
                <div className={`flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${isPositive ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                    }`}>
                    {isPositive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                    <span>{trendValue}</span>
                </div>
                <span className="text-xs text-surface-400">vs last month</span>
            </div>
        </div>
    )
}

export default StatCard
