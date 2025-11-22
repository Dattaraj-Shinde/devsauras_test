'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    FileText,
    Settings,
    HelpCircle,
    LogOut,
    Truck,
    ArrowLeftRight,
    ClipboardList
} from 'lucide-react'

const Sidebar = () => {
    const pathname = usePathname()

    const menuItems = [
        { name: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
        { name: 'Inventory', icon: Package, href: '/inventory' },
        { name: 'Receipts', icon: ClipboardList, href: '/receipts' },
        { name: 'Deliveries', icon: Truck, href: '/deliveries' },
        { name: 'Transfers', icon: ArrowLeftRight, href: '/transfers' },
        { name: 'Reports', icon: FileText, href: '/reports' },
        { name: 'Settings', icon: Settings, href: '/settings' },
    ]

    return (
        <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-surface-200 bg-white transition-transform">
            <div className="flex h-full flex-col">
                {/* Logo */}
                <div className="flex h-16 items-center border-b border-surface-100 px-6">
                    <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600 text-white font-bold">
                            S
                        </div>
                        <span className="text-xl font-bold text-surface-900">StockMaster</span>
                    </div>
                </div>

                {/* Navigation */}
                <div className="flex-1 overflow-y-auto py-4">
                    <ul className="space-y-1 px-3">
                        {menuItems.map((item) => {
                            const isActive = pathname === item.href
                            return (
                                <li key={item.name}>
                                    <Link
                                        href={item.href}
                                        className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200
                      ${isActive
                                                ? 'bg-primary-50 text-primary-700 shadow-sm'
                                                : 'text-surface-600 hover:bg-surface-50 hover:text-surface-900'
                                            }`}
                                    >
                                        <item.icon className={`h-5 w-5 ${isActive ? 'text-primary-600' : 'text-surface-400'}`} />
                                        {item.name}
                                    </Link>
                                </li>
                            )
                        })}
                    </ul>
                </div>

                {/* Bottom Actions */}
                <div className="border-t border-surface-100 p-4">
                    <ul className="space-y-1">
                        <li>
                            <Link
                                href="/help"
                                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-surface-600 hover:bg-surface-50 hover:text-surface-900 transition-colors"
                            >
                                <HelpCircle className="h-5 w-5 text-surface-400" />
                                Help Center
                            </Link>
                        </li>
                        <li>
                            <button
                                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
                                onClick={() => {
                                    localStorage.removeItem('token')
                                    window.location.href = '/login'
                                }}
                            >
                                <LogOut className="h-5 w-5" />
                                Logout
                            </button>
                        </li>
                    </ul>

                    {/* User Profile Summary */}
                    <div className="mt-4 flex items-center gap-3 rounded-xl border border-surface-200 p-3 shadow-sm">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-100 text-primary-700 font-semibold text-sm">
                            JD
                        </div>
                        <div className="flex-1 overflow-hidden">
                            <p className="truncate text-sm font-semibold text-surface-900">John Doe</p>
                            <p className="truncate text-xs text-surface-500">Manager</p>
                        </div>
                    </div>
                </div>
            </div>
        </aside>
    )
}

export default Sidebar
