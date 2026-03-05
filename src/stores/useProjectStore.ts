import { create } from 'zustand';
import { ProjectPL, BusinessUnit } from '../types';

interface ProjectState {
    projects: ProjectPL[];
    clients: string[];
    agencies: string[];
    addProject: (project: ProjectPL) => void;
    updateProject: (id: string, project: ProjectPL) => void;
    deleteProject: (id: string) => void;
    getProject: (id: string) => ProjectPL | undefined;
}

const initialClients = ['株式会社サンプルA', 'テスト商事', 'デジタルマーケティング工房', '未来デザイン', 'グローバルリンク', 'Benten合同会社'];
const initialAgencies: string[] = ['代理店X', 'メディア総研', 'アドバンス広告', '-'];

const generateSampleProjects = (): ProjectPL[] => {
    const projects: ProjectPL[] = [];
    const units: BusinessUnit[] = ['ALS本誌', 'ALSプライム', 'ALSプラス'];
    const months = ['2601(03月号)', '2602(04月号)', '2603(05月号)'];

    for (let m = 0; m < months.length; m++) {
        for (let i = 1; i <= 5; i++) {
            const id = `prj-${m}-${i}`;
            const revenue = 100000 + Math.floor(Math.random() * 500000);
            const expense = Math.floor(revenue * 0.4 + Math.random() * 100000);

            projects.push({
                id,
                issueDate: `2026-0${m + 1}-0${i + 5}`,
                salesRep: ['大森', '高山', '佐藤', '田中'][Math.floor(Math.random() * 4)],
                editor: ['高山', '佐藤', '田中', '大森'][Math.floor(Math.random() * 4)],
                jobCode: `JOB-${m}${i}`,
                businessUnit: units[Math.floor(Math.random() * units.length)],
                category: 'タイアップ広告',
                settlementMonth: months[m],
                client: initialClients[Math.floor(Math.random() * initialClients.length)],
                agency: initialAgencies[Math.floor(Math.random() * initialAgencies.length)],
                theme: `2026年${m + 1}月度 企画案 ${i}`,
                publishDate: `2026-0${m + 1}-25`,
                revenues: [
                    { id: '1', label: '本体売上', amount: revenue },
                    { id: '2', label: '先方負担経費', amount: Math.floor(Math.random() * 20000) },
                ],
                expenses: [
                    { id: '1', label: '制作費', amount: expense, vendor: '外注先A', category: '制作費' },
                ],
                allocations: [
                    { unit: 'ALS本誌', ratio: 100 },
                    { unit: 'ALSプライム', ratio: 0 },
                    { unit: 'ALSプラス', ratio: 0 },
                ],
            });
        }
    }
    return projects;
};

export const useProjectStore = create<ProjectState>((set, get) => ({
    projects: generateSampleProjects(),
    clients: initialClients,
    agencies: initialAgencies,
    addProject: (project) => set((state) => ({ projects: [...state.projects, project] })),
    updateProject: (id, updatedProject) => set((state) => ({
        projects: state.projects.map((p) => (p.id === id ? updatedProject : p)),
    })),
    deleteProject: (id) => set((state) => ({
        projects: state.projects.filter((p) => p.id !== id),
    })),
    getProject: (id) => get().projects.find((p) => p.id === id),
}));
