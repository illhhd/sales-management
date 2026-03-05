import React, { useState } from 'react';
import { LayoutDashboard, FileSpreadsheet, ReceiptText, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from './ui';

interface NavItemProps {
    icon: React.ElementType;
    label: string;
    active?: boolean;
    onClick: () => void;
    collapsed?: boolean;
}

function NavItem({ icon: Icon, label, active, onClick, collapsed }: NavItemProps) {
    return (
        <button
            onClick={onClick}
            className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all mb-1",
                active ? "bg-slate-900 text-white shadow-md" : "text-slate-500 hover:bg-slate-100 hover:text-slate-900",
                collapsed && "justify-center px-2"
            )}
        >
            <Icon size={20} className="shrink-0" />
            {!collapsed && <span className="font-medium text-sm">{label}</span>}
        </button>
    );
}

export function Shell({ children, currentView, onViewChange }: {
    children: React.ReactNode;
    currentView: string;
    onViewChange: (view: string) => void;
}) {
    const [collapsed, setCollapsed] = useState(false);

    const navItems = [
        { id: 'list', label: '案件一覧', icon: LayoutDashboard },
        { id: 'dashboard', label: '営業進捗・予実', icon: FileSpreadsheet },
        { id: 'invoice', label: '請求書発行資料', icon: ReceiptText },
        { id: 'pl', label: '案件収支管理', icon: ChevronRight },
    ];

    return (
        <div className="flex h-screen bg-slate-50 text-slate-900 overflow-hidden">
            {/* Sidebar */}
            <aside
                className={cn(
                    "bg-white border-r border-slate-200 flex flex-col transition-all duration-300 ease-in-out",
                    collapsed ? "w-20" : "w-64"
                )}
            >
                <div className="p-6 flex items-center justify-between">
                    {!collapsed && <h1 className="text-xl font-bold tracking-tight text-slate-900">SalesMgr</h1>}
                    <button
                        onClick={() => setCollapsed(!collapsed)}
                        className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
                    >
                        {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
                    </button>
                </div>

                <nav className="flex-1 px-3 mt-4">
                    {navItems.map((item) => (
                        <NavItem
                            key={item.id}
                            icon={item.icon}
                            label={item.label}
                            active={currentView === item.id}
                            onClick={() => onViewChange(item.id)}
                            collapsed={collapsed}
                        />
                    ))}
                </nav>

                <div className="p-4 border-t border-slate-100">
                    {!collapsed && (
                        <div className="flex items-center gap-3 px-2">
                            <div className="w-8 h-8 rounded-full bg-slate-200" />
                            <div className="flex flex-col">
                                <span className="text-xs font-semibold">User Name</span>
                                <span className="text-[10px] text-slate-400 uppercase tracking-wider">Administrator</span>
                            </div>
                        </div>
                    )}
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto p-8">
                <div className="max-w-7xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}
