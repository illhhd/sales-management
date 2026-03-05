import { useState, useMemo, useEffect } from 'react';
import { Card, Button } from './ui';
import type { ProjectPL, RevenueItem, ExpenseItem } from '../types';
import { Save, ChevronLeft, Plus, Trash2 } from 'lucide-react';
import { useProjectStore } from '../stores/useProjectStore';

export function PLView({ projectId, onBack }: { projectId?: string; onBack: () => void }) {
    const store = useProjectStore();
    const [data, setData] = useState<ProjectPL | null>(null);

    useEffect(() => {
        if (projectId === 'new') {
            setData({
                id: `prj-${Date.now()}`,
                issueDate: new Date().toISOString().split('T')[0],
                salesRep: '',
                editor: '',
                jobCode: '',
                businessUnit: 'ALS本誌',
                category: '',
                settlementMonth: '2603(05月号)',
                client: '',
                agency: '',
                theme: '',
                publishDate: '',
                revenues: [
                    { id: '1', label: '本体売上', amount: 0 },
                ],
                expenses: [],
                allocations: [
                    { unit: 'ALS本誌', ratio: 100 },
                    { unit: 'ALSプライム', ratio: 0 },
                    { unit: 'ALSプラス', ratio: 0 },
                ],
            });
        } else if (projectId) {
            const prj = store.getProject(projectId);
            if (prj) {
                setData(JSON.parse(JSON.stringify(prj))); // Deep clone for local editing
            } else {
                setData(null);
            }
        } else {
            setData(null);
        }
    }, [projectId, store]);

    const totals = useMemo(() => {
        if (!data) return { revenueTotal: 0, expenseTotal: 0, grossProfit: 0, margin: 0 };
        const revenueTotal = data.revenues.reduce((sum, item) => sum + item.amount, 0);
        const expenseTotal = data.expenses.reduce((sum, item) => sum + item.amount, 0);
        const grossProfit = revenueTotal - expenseTotal;
        const margin = revenueTotal > 0 ? (grossProfit / revenueTotal) * 100 : 0;

        return { revenueTotal, expenseTotal, grossProfit, margin };
    }, [data?.revenues, data?.expenses]);

    if (!projectId) {
        return (
            <div className="flex flex-col items-center justify-center p-24 text-center space-y-4 animate-in fade-in duration-500">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                    <ChevronLeft size={32} />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-slate-900">案件が選択されていません</h3>
                    <p className="text-slate-500 mt-2 max-w-xs">
                        案件一覧から案件を選択するか、新規案件作成ボタンから入力を開始してください。
                    </p>
                </div>
                <Button variant="primary" onClick={onBack}>
                    案件一覧に戻る
                </Button>
            </div>
        );
    }

    if (!data) return <div className="p-12 text-center text-slate-400">読み込み中...</div>;

    const updateField = (field: keyof ProjectPL, value: any) => {
        setData(prev => prev ? ({ ...prev, [field]: value }) : null);
    };

    const updateRevenue = (id: string, field: keyof RevenueItem, value: any) => {
        setData(prev => prev ? ({
            ...prev,
            revenues: prev.revenues.map(item => item.id === id ? { ...item, [field]: value } : item)
        }) : null);
    };

    const updateExpense = (id: string, field: keyof ExpenseItem, value: any) => {
        setData(prev => prev ? ({
            ...prev,
            expenses: prev.expenses.map(item => item.id === id ? { ...item, [field]: value } : item)
        }) : null);
    };

    const addRevenue = () => {
        setData(prev => prev ? ({
            ...prev,
            revenues: [...prev.revenues, { id: Date.now().toString(), label: '', amount: 0 }]
        }) : null);
    };

    const addExpense = () => {
        setData(prev => prev ? ({
            ...prev,
            expenses: [...prev.expenses, { id: Date.now().toString(), label: '', amount: 0, vendor: '', category: 'その他経費' }]
        }) : null);
    };

    const removeItem = (type: 'revenues' | 'expenses', id: string) => {
        setData(prev => prev ? ({
            ...prev,
            [type]: prev[type].filter((item: any) => item.id !== id)
        }) : null);
    };

    const handleSave = () => {
        if (projectId === 'new') {
            store.addProject(data);
        } else {
            store.updateProject(data.id, data);
        }
        onBack();
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" onClick={onBack} className="p-2 aspect-square rounded-full">
                        <ChevronLeft size={24} />
                    </Button>
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900">
                            {projectId === 'new' ? '新規案件登録' : '案件収支編集'}
                        </h2>
                        <p className="text-slate-500 text-sm mt-1">
                            {data.client || 'クライアント未設定'} - {data.theme || 'テーマ未設定'}
                        </p>
                    </div>
                </div>
                <Button variant="primary" onClick={handleSave} className="flex items-center gap-2">
                    <Save size={18} />
                    <span>保存する</span>
                </Button>
            </div>

            <Card className="p-8">
                <div className="grid grid-cols-4 gap-6">
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">起票日</label>
                        <input
                            type="date"
                            value={data.issueDate}
                            onChange={(e) => updateField('issueDate', e.target.value)}
                            className="px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/5 transition-all text-sm"
                        />
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">営業担当</label>
                        <input
                            type="text"
                            placeholder="担当者名"
                            value={data.salesRep}
                            onChange={(e) => updateField('salesRep', e.target.value)}
                            className="px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/5 transition-all text-sm"
                        />
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">編集担当</label>
                        <input
                            type="text"
                            placeholder="担当者名"
                            value={data.editor}
                            onChange={(e) => updateField('editor', e.target.value)}
                            className="px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/5 transition-all text-sm"
                        />
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">JOB CODE</label>
                        <input
                            type="text"
                            placeholder="JOB-XXXX"
                            value={data.jobCode}
                            onChange={(e) => updateField('jobCode', e.target.value)}
                            className="px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/5 transition-all text-sm"
                        />
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">事業体</label>
                        <select
                            value={data.businessUnit}
                            onChange={(e) => updateField('businessUnit', e.target.value)}
                            className="px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/5 transition-all text-sm"
                        >
                            <option>ALS本誌</option>
                            <option>ALSプライム</option>
                            <option>ALSプラス</option>
                        </select>
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">精算月度</label>
                        <select
                            value={data.settlementMonth}
                            onChange={(e) => updateField('settlementMonth', e.target.value)}
                            className="px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/5 transition-all text-sm"
                        >
                            <option value="2601(03月号)">2601(03月号)</option>
                            <option value="2602(04月号)">2602(04月号)</option>
                            <option value="2603(05月号)">2603(05月号)</option>
                        </select>
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">CL</label>
                        <select
                            value={data.client}
                            onChange={(e) => updateField('client', e.target.value)}
                            className="px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/5 transition-all text-sm"
                        >
                            <option value="">クライアントを選択</option>
                            {store.clients.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">代理店</label>
                        <select
                            value={data.agency}
                            onChange={(e) => updateField('agency', e.target.value)}
                            className="px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/5 transition-all text-sm"
                        >
                            <option value="">代理店を選択</option>
                            {store.agencies.map(a => <option key={a} value={a}>{a}</option>)}
                        </select>
                    </div>
                    <div className="col-span-3 flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">テーマ</label>
                        <input
                            type="text"
                            placeholder="プロジェクト名・テーマ"
                            value={data.theme}
                            onChange={(e) => updateField('theme', e.target.value)}
                            className="px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/5 transition-all text-sm"
                        />
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">公開予定</label>
                        <input
                            type="date"
                            value={data.publishDate}
                            onChange={(e) => updateField('publishDate', e.target.value)}
                            className="px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/5 transition-all text-sm"
                        />
                    </div>
                </div>
            </Card>

            <div className="grid grid-cols-12 gap-6">
                {/* Sales Table */}
                <div className="col-span-4">
                    <Card className="p-6 h-full flex flex-col">
                        <h3 className="text-sm font-bold mb-4 flex items-center justify-between">
                            売上
                            <Button variant="ghost" onClick={addRevenue} className="p-1 px-2 text-[10px] h-auto flex items-center gap-1">
                                <Plus size={12} />
                                項目の追加
                            </Button>
                        </h3>
                        <div className="flex-1 space-y-4">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="text-slate-400 text-[10px] uppercase tracking-wider text-left border-b border-slate-100">
                                        <th className="pb-2 font-semibold">項目</th>
                                        <th className="pb-2 font-semibold text-right">概算金額</th>
                                        <th className="pb-2"></th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {data.revenues.map((item) => (
                                        <tr key={item.id} className="group">
                                            <td className="py-2 pr-2">
                                                <input
                                                    className="w-full bg-transparent focus:outline-none"
                                                    value={item.label}
                                                    placeholder="売上項目"
                                                    onChange={(e) => updateRevenue(item.id, 'label', e.target.value)}
                                                />
                                            </td>
                                            <td className="py-2">
                                                <input
                                                    type="number"
                                                    className="w-full bg-transparent text-right focus:outline-none"
                                                    value={item.amount}
                                                    onChange={(e) => updateRevenue(item.id, 'amount', Number(e.target.value))}
                                                />
                                            </td>
                                            <td className="py-2 pl-2 text-right">
                                                <button
                                                    onClick={() => removeItem('revenues', item.id)}
                                                    className="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-500 transition-all"
                                                >
                                                    <Trash2 size={14} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between items-center px-1">
                            <span className="text-xs font-bold uppercase text-slate-400">売上合計</span>
                            <span className="text-lg font-bold">¥{totals.revenueTotal.toLocaleString()}</span>
                        </div>
                    </Card>
                </div>

                {/* Expenses Table */}
                <div className="col-span-8">
                    <Card className="p-6">
                        <h3 className="text-sm font-bold mb-4 flex items-center justify-between">
                            費用 (税別)
                            <Button variant="ghost" onClick={addExpense} className="p-1 px-2 text-[10px] h-auto flex items-center gap-1">
                                <Plus size={12} />
                                項目の追加
                            </Button>
                        </h3>
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="text-slate-400 text-[10px] uppercase tracking-wider text-left border-b border-slate-100">
                                    <th className="pb-2 font-semibold">項目</th>
                                    <th className="pb-2 font-semibold">外注先</th>
                                    <th className="pb-2 font-semibold">区分</th>
                                    <th className="pb-2 font-semibold text-right">概算金額</th>
                                    <th className="pb-2"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {data.expenses.map((item) => (
                                    <tr key={item.id} className="group">
                                        <td className="py-2 pr-2">
                                            <input
                                                className="w-full bg-transparent focus:outline-none"
                                                value={item.label}
                                                placeholder="費用項目"
                                                onChange={(e) => updateExpense(item.id, 'label', e.target.value)}
                                            />
                                        </td>
                                        <td className="py-2 pr-2">
                                            <input
                                                className="w-full bg-transparent focus:outline-none"
                                                value={item.vendor}
                                                placeholder="外注先名"
                                                onChange={(e) => updateExpense(item.id, 'vendor', e.target.value)}
                                            />
                                        </td>
                                        <td className="py-2 pr-2">
                                            <select
                                                className="w-full bg-transparent focus:outline-none appearance-none cursor-pointer"
                                                value={item.category}
                                                onChange={(e) => updateExpense(item.id, 'category', e.target.value)}
                                            >
                                                <option>制作費</option>
                                                <option>原稿料</option>
                                                <option>その他経費</option>
                                            </select>
                                        </td>
                                        <td className="py-2 text-right">
                                            <input
                                                type="number"
                                                className="w-full bg-transparent text-right focus:outline-none"
                                                value={item.amount}
                                                onChange={(e) => updateExpense(item.id, 'amount', Number(e.target.value))}
                                            />
                                        </td>
                                        <td className="py-2 pl-2 text-right">
                                            <button
                                                onClick={() => removeItem('expenses', item.id)}
                                                className="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-500 transition-all"
                                            >
                                                <Trash2 size={14} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <div className="mt-4 pt-4 border-t border-slate-100 flex justify-end gap-12 items-center px-1">
                            <div className="flex flex-col items-end">
                                <span className="text-[10px] font-bold uppercase text-slate-400">費用合計</span>
                                <span className="text-lg font-bold">¥{totals.expenseTotal.toLocaleString()}</span>
                            </div>
                            <div className="flex flex-col items-end border-l border-slate-100 pl-12">
                                <span className="text-[10px] font-bold uppercase text-slate-400">粗利</span>
                                <span className="text-lg font-bold text-slate-900 font-mono">¥{totals.grossProfit.toLocaleString()}</span>
                            </div>
                            <div className="flex flex-col items-end border-l border-slate-100 pl-12 bg-slate-900 text-white rounded-2xl px-6 py-2 shadow-lg">
                                <span className="text-[10px] font-bold uppercase text-slate-400">粗利率</span>
                                <span className="text-xl font-black">{totals.margin.toFixed(1)}%</span>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
