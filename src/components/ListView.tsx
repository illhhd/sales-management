import { useState, useMemo } from 'react';
import { useProjectStore } from '../stores/useProjectStore';
import { Card, Button } from './ui';
import { Search, Filter, ArrowRight } from 'lucide-react';
import { cn } from './ui';

export function ListView({ onSelectProject }: { onSelectProject: (id: string) => void }) {
    const projects = useProjectStore((state) => state.projects);
    const [selectedMonth, setSelectedMonth] = useState('2603(05月号)');
    const [search, setSearch] = useState('');

    const months = ['2601(03月号)', '2602(04月号)', '2603(05月号)'];

    const filteredProjects = useMemo(() => {
        return projects.filter((p) => {
            const matchMonth = p.settlementMonth === selectedMonth;
            const matchSearch = p.client.includes(search) || p.theme.includes(search) || p.jobCode.includes(search);
            return matchMonth && matchSearch;
        });
    }, [projects, selectedMonth, search]);

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">案件一覧</h2>
                    <p className="text-slate-500 text-sm mt-1">登録されている全ての案件を月別で管理します。</p>
                </div>
                <Button variant="primary" onClick={() => onSelectProject('new')}>
                    新規案件作成
                </Button>
            </div>

            <div className="flex items-center gap-4">
                <div className="flex bg-white p-1 rounded-2xl border border-slate-200 shadow-sm">
                    {months.map((m) => (
                        <button
                            key={m}
                            onClick={() => setSelectedMonth(m)}
                            className={cn(
                                "px-6 py-2 rounded-xl text-sm font-semibold transition-all",
                                selectedMonth === m
                                    ? "bg-slate-900 text-white shadow-md"
                                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                            )}
                        >
                            {m}
                        </button>
                    ))}
                </div>

                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="クライアント名、テーマ、JOB CODEで検索..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-900/5 transition-all text-sm"
                    />
                </div>
            </div>

            <Card className="overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-slate-50 border-b border-slate-100">
                        <tr className="text-slate-500 text-[10px] uppercase font-bold tracking-wider text-left">
                            <th className="px-6 py-4">JOB CODE</th>
                            <th className="px-6 py-4">クライアント / 代理店</th>
                            <th className="px-6 py-4">案件テーマ</th>
                            <th className="px-6 py-4">担当</th>
                            <th className="px-6 py-4 text-right">売上合計</th>
                            <th className="px-6 py-4"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {filteredProjects.map((prj) => {
                            const totalRevenue = prj.revenues.reduce((sum, r) => sum + r.amount, 0);
                            return (
                                <tr key={prj.id} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-6 py-4 font-mono font-medium text-slate-400">{prj.jobCode}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col">
                                            <span className="font-semibold text-slate-900">{prj.client}</span>
                                            <span className="text-[10px] text-slate-400">{prj.agency}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-slate-600 truncate max-w-xs">{prj.theme}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-500">
                                                {prj.salesRep.charAt(0)}
                                            </div>
                                            <span className="text-xs text-slate-600">{prj.salesRep}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right font-bold text-slate-900">
                                        ¥{totalRevenue.toLocaleString()}
                                    </td>
                                    <td className="px-6 py-4 text-right text-slate-400">
                                        <button
                                            onClick={() => onSelectProject(prj.id)}
                                            className="p-2 rounded-xl hover:bg-white border border-transparent hover:border-slate-200 hover:text-slate-900 transition-all"
                                        >
                                            <ArrowRight size={18} />
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                        {filteredProjects.length === 0 && (
                            <tr>
                                <td colSpan={6} className="px-6 py-12 text-center text-slate-400 italic">
                                    対象のデータが見つかりませんでした。
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </Card>
        </div>
    );
}
