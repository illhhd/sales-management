import { useState, useMemo } from 'react';
import { Card } from './ui';
import { LayoutDashboard, TrendingUp, Users, Target, ArrowRight } from 'lucide-react';
import { useProjectStore } from '../stores/useProjectStore';
import { cn } from './ui';

export function ProgressDashboard({ onSelectProject }: { onSelectProject: (id: string) => void }) {
    const projects = useProjectStore((state) => state.projects);
    const [selectedMonth, setSelectedMonth] = useState('2603(05月号)');

    const months = ['2601(03月号)', '2602(04月号)', '2603(05月号)'];

    const monthProjects = useMemo(() =>
        projects.filter(p => p.settlementMonth === selectedMonth),
        [projects, selectedMonth]);

    const stats = useMemo(() => {
        const totalRev = monthProjects.reduce((sum, p) => sum + p.revenues.reduce((s, r) => s + r.amount, 0), 0);
        const totalGP = monthProjects.reduce((sum, p) => {
            const rev = p.revenues.reduce((s, r) => s + r.amount, 0);
            const exp = p.expenses.reduce((s, r) => s + r.amount, 0);
            return sum + (rev - exp);
        }, 0);

        return [
            { label: '当月売上合計', value: `¥${totalRev.toLocaleString()}`, change: '+12.5%', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: '粗利合計', value: `¥${totalGP.toLocaleString()}`, change: '+8.2%', icon: Target, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: '進行中案件', value: `${monthProjects.length} 件`, change: '前月比 +2', icon: LayoutDashboard, color: 'text-indigo-600', bg: 'bg-indigo-50' },
            { label: 'アクティブCL', value: `${new Set(monthProjects.map(p => p.client)).size} 社`, change: '新規 +1', icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' },
        ];
    }, [monthProjects]);

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">営業進捗・予実管理</h2>
                    <p className="text-slate-500 text-sm mt-1">現在の売上進捗状況と予算達成度を確認できます。</p>
                </div>
                <div className="flex bg-white p-1 rounded-2xl border border-slate-200 shadow-sm">
                    {months.map((m) => (
                        <button
                            key={m}
                            onClick={() => setSelectedMonth(m)}
                            className={cn(
                                "px-4 py-1.5 rounded-xl text-xs font-semibold transition-all",
                                selectedMonth === m
                                    ? "bg-slate-900 text-white shadow-md"
                                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                            )}
                        >
                            {m}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <Card key={i} className="p-6 relative overflow-hidden group hover:shadow-md transition-all">
                        <div className={cn("absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full opacity-10 transition-transform group-hover:scale-110", stat.bg)} />
                        <div className="flex items-start justify-between relative">
                            <div className={cn("p-2 rounded-xl", stat.bg)}>
                                <stat.icon className={stat.color} size={20} />
                            </div>
                            <span className={cn("text-[10px] font-bold px-2 py-1 rounded-full", stat.bg, stat.color)}>
                                {stat.change}
                            </span>
                        </div>
                        <div className="mt-4">
                            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{stat.label}</p>
                            <p className="text-2xl font-black text-slate-900 mt-1">{stat.value}</p>
                        </div>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-3 gap-6">
                <Card className="col-span-2 p-8">
                    <h3 className="text-sm font-bold mb-6">直近の案件と収支</h3>
                    <div className="space-y-4">
                        {monthProjects.slice(0, 5).map((prj) => {
                            const rev = prj.revenues.reduce((s, r) => s + r.amount, 0);
                            const exp = prj.expenses.reduce((s, r) => s + r.amount, 0);
                            const margin = rev > 0 ? ((rev - exp) / rev) * 100 : 0;
                            return (
                                <div key={prj.id} className="flex items-center justify-between p-4 rounded-2xl border border-slate-50 hover:border-slate-200 hover:bg-slate-50/50 transition-all group">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-[10px] font-bold text-white">
                                            {prj.businessUnit.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-900">{prj.client}</p>
                                            <p className="text-[10px] text-slate-400">{prj.theme}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-12">
                                        <div className="text-right">
                                            <p className="text-xs font-bold text-slate-900">¥{rev.toLocaleString()}</p>
                                            <p className={cn("text-[10px] font-bold", margin > 50 ? "text-emerald-500" : "text-blue-500")}>
                                                粗利率 {margin.toFixed(0)}%
                                            </p>
                                        </div>
                                        <button
                                            onClick={() => onSelectProject(prj.id)}
                                            className="p-2 rounded-xl text-slate-300 group-hover:text-slate-900 group-hover:bg-white border border-transparent group-hover:border-slate-200 transition-all"
                                        >
                                            <ArrowRight size={18} />
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </Card>

                <Card className="bg-slate-900 p-8 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 -mr-32 -mt-32 rounded-full" />
                    <h3 className="text-sm font-bold mb-2 relative">予算達成率</h3>
                    <p className="text-[10px] text-white/40 mb-8 relative">{selectedMonth}</p>

                    <div className="flex flex-col items-center justify-center py-8 relative">
                        <div className="text-6xl font-black mb-2 tracking-tighter">74%</div>
                        <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest text-center">
                            目標 ¥1,680,000 まで<br />あと ¥430,000
                        </p>
                    </div>

                    <div className="w-full h-1 bg-white/10 rounded-full mt-8 overflow-hidden relative">
                        <div className="h-full bg-white w-3/4" />
                    </div>
                </Card>
            </div>
        </div>
    );
}
