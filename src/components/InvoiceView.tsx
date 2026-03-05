import { useState, useMemo } from 'react';
import { Card, Button } from './ui';
import { Download, FileText, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';
import { useProjectStore } from '../stores/useProjectStore';
import { cn } from './ui';

export function InvoiceView({ onSelectProject }: { onSelectProject: (id: string) => void }) {
    const projects = useProjectStore((state) => state.projects);
    const [selectedMonth, setSelectedMonth] = useState('2603(05月号)');

    const months = ['2601(03月号)', '2602(04月号)', '2603(05月号)'];

    const monthProjects = useMemo(() =>
        projects.filter(p => p.settlementMonth === selectedMonth),
        [projects, selectedMonth]);

    const sortedProjects = useMemo(() => {
        return [...monthProjects].sort((a, b) => a.client.localeCompare(b.client));
    }, [monthProjects]);

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">請求書発行用資料</h2>
                    <p className="text-slate-500 text-sm mt-1">経理提出用の案件別・クライアント別集計データです。</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex bg-white p-1 rounded-2xl border border-slate-200 shadow-sm mr-4">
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
                    <Button variant="secondary" className="flex items-center gap-2">
                        <Download size={18} />
                        <span>CSV出力</span>
                    </Button>
                </div>
            </div>

            <Card className="overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-slate-50 border-b border-slate-100">
                        <tr className="text-slate-500 text-[10px] uppercase font-bold tracking-wider text-left">
                            <th className="px-6 py-4">ステータス</th>
                            <th className="px-6 py-4">クライアント</th>
                            <th className="px-6 py-4">代理店</th>
                            <th className="px-6 py-4">案件テーマ</th>
                            <th className="px-6 py-4 text-right">請求金額 (税込)</th>
                            <th className="px-6 py-4"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {sortedProjects.map((prj) => {
                            const totalAmount = prj.revenues.reduce((sum, r) => sum + r.amount, 0) * 1.1; // Simple tax calc
                            const status = prj.jobCode ? 'ready' : 'pending';

                            return (
                                <tr key={prj.id} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-6 py-4">
                                        {status === 'ready' ? (
                                            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                                                <CheckCircle2 size={10} />
                                                起票済み
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded-full">
                                                <AlertCircle size={10} />
                                                未完了
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 font-semibold text-slate-900">{prj.client}</td>
                                    <td className="px-6 py-4 text-slate-500">{prj.agency}</td>
                                    <td className="px-6 py-4 text-slate-600 truncate max-w-xs">{prj.theme}</td>
                                    <td className="px-6 py-4 text-right font-bold text-slate-900">
                                        ¥{Math.floor(totalAmount).toLocaleString()}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button
                                            onClick={() => onSelectProject(prj.id)}
                                            className="p-2 rounded-xl text-slate-300 group-hover:text-slate-900 hover:bg-white border border-transparent hover:border-slate-200 transition-all"
                                        >
                                            <ArrowRight size={18} />
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </Card>

            <div className="grid grid-cols-3 gap-6">
                <Card className="p-6 border-l-4 border-l-slate-900">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">総請求件数</p>
                    <p className="text-2xl font-black text-slate-900">{monthProjects.length} 件</p>
                </Card>
                <Card className="p-6 border-l-4 border-l-emerald-500">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">発行待ち</p>
                    <p className="text-2xl font-black text-slate-900">{monthProjects.filter(p => !p.jobCode).length} 件</p>
                </Card>
                <Card className="p-6 border-l-4 border-l-blue-500">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">当月請求総額 (税込)</p>
                    <p className="text-2xl font-black text-slate-900">
                        ¥{Math.floor(monthProjects.reduce((sum, p) => sum + p.revenues.reduce((s, r) => s + r.amount, 0), 0) * 1.1).toLocaleString()}
                    </p>
                </Card>
            </div>
        </div>
    );
}
