export type BusinessUnit = 'ALS本誌' | 'ALSプライム' | 'ALSプラス';

export interface RevenueItem {
    id: string;
    label: string;
    amount: number;
}

export interface ExpenseItem {
    id: string;
    label: string;
    amount: number;
    vendor: string;
    category: string;
}

export interface ProjectPL {
    id: string;
    issueDate: string;
    salesRep: string;
    editor: string;
    jobCode: string;
    businessUnit: BusinessUnit;
    category: string;
    settlementMonth: string;
    client: string;
    agency: string;
    theme: string;
    publishDate: string;
    revenues: RevenueItem[];
    expenses: ExpenseItem[];
    allocations: {
        unit: BusinessUnit;
        ratio: number;
    }[];
}
