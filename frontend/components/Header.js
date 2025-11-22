'use client'

import { Search, Bell, Menu } from 'lucide-react'

const Header = () => {
    return (
        <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-surface-200 bg-white/80 px-6 backdrop-blur-xl transition-all">
            <div className="flex items-center gap-4">
                <button className="rounded-lg p-2 text-surface-500 hover:bg-surface-100 lg:hidden">
                    <Menu className="h-6 w-6" />
                </button>

                {/* Search Bar */}
                <div className="hidden md:block">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-400" />
                        <input
                            type="text"
                            placeholder="Search anything..."
                            className="h-10 w-64 rounded-xl border border-surface-200 bg-surface-50 pl-10 pr-4 text-sm text-surface-900 placeholder-surface-400 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 transition-all"
                        />
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <button className="relative rounded-xl bg-surface-50 p-2.5 text-surface-500 hover:bg-surface-100 hover:text-primary-600 transition-colors">
                    <Bell className="h-5 w-5" />
                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
                </button>
            </div>
        </header>
    )
}

export default Header
