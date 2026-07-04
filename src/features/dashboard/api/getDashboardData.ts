import { useQuery } from '@tanstack/react-query'

export interface CashFlowPoint {
  date: string
  inflow: number
  outflow: number
}

export interface IncomeExpensePoint {
  date: string
  income: number
  expense: number
}

export interface ExpenseComposition {
  category: string
  amount: number // Minor units
}

export interface BankAccount {
  id: string
  name: string
  accountNumber: string
  balance: number // Minor units
  type: 'checking' | 'savings' | 'credit'
}

export interface DashboardData {
  receivables: {
    current: number
    overdue: number
  }
  payables: {
    current: number
    overdue: number
  }
  cashFlow: CashFlowPoint[]
  incomeVsExpense: IncomeExpensePoint[]
  topExpenses: ExpenseComposition[]
  bankBalances: BankAccount[]
}

const mockData30d: DashboardData = {
  receivables: {
    current: 3450000, // $34,500.00
    overdue: 820000,  // $8,200.00
  },
  payables: {
    current: 1890000, // $18,900.00
    overdue: 420000,  // $4,200.00
  },
  cashFlow: [
    { date: 'Jun 05', inflow: 500000, outflow: 300000 },
    { date: 'Jun 10', inflow: 750000, outflow: 450000 },
    { date: 'Jun 15', inflow: 620000, outflow: 520000 },
    { date: 'Jun 20', inflow: 980000, outflow: 610000 },
    { date: 'Jun 25', inflow: 1100000, outflow: 750000 },
    { date: 'Jun 30', inflow: 1250000, outflow: 800000 },
  ],
  incomeVsExpense: [
    { date: 'Jun 05', income: 450000, expense: 280000 },
    { date: 'Jun 10', income: 680000, expense: 390000 },
    { date: 'Jun 15', income: 590000, expense: 480000 },
    { date: 'Jun 20', income: 890000, expense: 550000 },
    { date: 'Jun 25', income: 1050000, expense: 700000 },
    { date: 'Jun 30', income: 1180000, expense: 740000 },
  ],
  topExpenses: [
    { category: 'Rent & Lease', amount: 350000 },  // $3,500
    { category: 'Salaries & Wages', amount: 1200000 }, // $12,000
    { category: 'Software & SaaS', amount: 480000 }, // $4,800
    { category: 'Utilities', amount: 150000 }, // $1,500
    { category: 'Marketing', amount: 220000 }, // $2,200
  ],
  bankBalances: [
    { id: 'acc_1', name: 'SVB Operating Checking', accountNumber: '•••• 4920', balance: 8425000, type: 'checking' },
    { id: 'acc_2', name: 'Chase Money Market', accountNumber: '•••• 8831', balance: 14500000, type: 'savings' },
    { id: 'acc_3', name: 'Amex Business Gold', accountNumber: '•••• 1002', balance: -345000, type: 'credit' },
  ],
}

const mockData90d: DashboardData = {
  receivables: {
    current: 4120000,
    overdue: 1150000,
  },
  payables: {
    current: 2150000,
    overdue: 620000,
  },
  cashFlow: [
    { date: 'Apr 2026', inflow: 2500000, outflow: 1800000 },
    { date: 'May 2026', inflow: 2900000, outflow: 2100000 },
    { date: 'Jun 2026', inflow: 3400000, outflow: 2400000 },
  ],
  incomeVsExpense: [
    { date: 'Apr 2026', income: 2300000, expense: 1700000 },
    { date: 'May 2026', income: 2700000, expense: 2000000 },
    { date: 'Jun 2026', income: 3200000, expense: 2300000 },
  ],
  topExpenses: [
    { category: 'Rent & Lease', amount: 1050000 },
    { category: 'Salaries & Wages', amount: 3600000 },
    { category: 'Software & SaaS', amount: 1440000 },
    { category: 'Utilities', amount: 450000 },
    { category: 'Marketing', amount: 660000 },
  ],
  bankBalances: [
    { id: 'acc_1', name: 'SVB Operating Checking', accountNumber: '•••• 4920', balance: 8425000, type: 'checking' },
    { id: 'acc_2', name: 'Chase Money Market', accountNumber: '•••• 8831', balance: 14500000, type: 'savings' },
    { id: 'acc_3', name: 'Amex Business Gold', accountNumber: '•••• 1002', balance: -345000, type: 'credit' },
  ],
}

const mockData12m: DashboardData = {
  receivables: {
    current: 5800000,
    overdue: 1950000,
  },
  payables: {
    current: 3100000,
    overdue: 980000,
  },
  cashFlow: [
    { date: 'Q3 2025', inflow: 7800000, outflow: 5600000 },
    { date: 'Q4 2025', inflow: 9200000, outflow: 6400000 },
    { date: 'Q1 2026', inflow: 8500000, outflow: 6100000 },
    { date: 'Q2 2026', inflow: 10400000, outflow: 7300000 },
  ],
  incomeVsExpense: [
    { date: 'Q3 2025', income: 7400000, expense: 5200000 },
    { date: 'Q4 2025', income: 8900000, expense: 6000000 },
    { date: 'Q1 2026', income: 8100000, expense: 5800000 },
    { date: 'Q2 2026', income: 9800000, expense: 6900000 },
  ],
  topExpenses: [
    { category: 'Rent & Lease', amount: 4200000 },
    { category: 'Salaries & Wages', amount: 14400000 },
    { category: 'Software & SaaS', amount: 5760000 },
    { category: 'Utilities', amount: 1800000 },
    { category: 'Marketing', amount: 2640000 },
  ],
  bankBalances: [
    { id: 'acc_1', name: 'SVB Operating Checking', accountNumber: '•••• 4920', balance: 8425000, type: 'checking' },
    { id: 'acc_2', name: 'Chase Money Market', accountNumber: '•••• 8831', balance: 14500000, type: 'savings' },
    { id: 'acc_3', name: 'Amex Business Gold', accountNumber: '•••• 1002', balance: -345000, type: 'credit' },
  ],
}

export function useDashboardData(period: string) {
  return useQuery<DashboardData>({
    queryKey: ['dashboard', period],
    queryFn: async () => {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 800))
      if (period === '90d') return mockData90d
      if (period === '12m') return mockData12m
      return mockData30d
    },
  })
}
