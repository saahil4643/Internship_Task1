import * as React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDashboardData } from '@/features/dashboard/api/getDashboardData'
import { formatCurrency } from '@/shared/lib/formatters'
import { Card, CardHeader, CardTitle, CardContent } from '@/shared/components/ui/Card'
import { SkeletonBlock } from '@/shared/components/ui/SkeletonBlock'
import { cn } from '@/shared/lib/utils'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import {
  ArrowUpRight,
  CheckSquare,
  Square,
  RefreshCw,
  TrendingUp,
} from 'lucide-react'

const CHART_COLORS = ['#2C5F6F', '#E8A33D', '#5B8C9C', '#C4392B', '#8E6FCE', '#3FA37A']

interface TooltipPayloadItem {
  name?: string
  value?: number
  color?: string
  fill?: string
}

interface CustomTooltipProps {
  active?: boolean
  payload?: TooltipPayloadItem[]
  label?: string
}

// Format Recharts Tooltip
const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-neutral-0 border border-neutral-300 p-space-3 rounded-md shadow-md">
        <p className="text-small font-bold text-neutral-900 mb-1">{label}</p>
        {payload.map((item: TooltipPayloadItem, index: number) => (
          <p key={index} className="text-small tabular-nums" style={{ color: item.color || item.fill }}>
            {item.name}: {formatCurrency(item.value || 0)}
          </p>
        ))}
      </div>
    )
  }
  return null
}

export default function DashboardPage() {
  const navigate = useNavigate()
  const [period, setPeriod] = React.useState<'30d' | '90d' | '12m'>('30d')
  
  // Retrieve stubbed data via TanStack Query
  const { data, isLoading, refetch, isFetching } = useDashboardData(period)

  // Interactive Checklist State saved in localStorage
  const [checklist, setChecklist] = React.useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem('zbooks_dashboard_checklist')
    return saved
      ? JSON.parse(saved)
      : {
          profile: true,
          customer: false,
          vendor: false,
          estimate: false,
          bank: false,
        }
  })

  React.useEffect(() => {
    localStorage.setItem('zbooks_dashboard_checklist', JSON.stringify(checklist))
  }, [checklist])

  const toggleChecklistItem = (key: string) => {
    setChecklist(prev => ({ ...prev, [key]: !prev[key] }))
  }

  // Calculate Net Cash Flow
  const totalInflow = data?.cashFlow.reduce((sum, p) => sum + p.inflow, 0) || 0
  const totalOutflow = data?.cashFlow.reduce((sum, p) => sum + p.outflow, 0) || 0
  const netCashFlow = totalInflow - totalOutflow

  // Render Skeleton Placeholders for all sections
  if (isLoading) {
    return (
      <div className="p-space-6 flex flex-col gap-space-5">
        {/* Header Skeleton */}
        <div className="flex justify-between items-center">
          <SkeletonBlock height={32} width={180} />
          <SkeletonBlock height={36} width={140} />
        </div>

        {/* KPI Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-4">
          <Card>
            <div className="flex flex-col gap-2">
              <SkeletonBlock height={14} width={100} />
              <SkeletonBlock height={28} width={150} />
              <div className="flex gap-2 mt-2">
                <SkeletonBlock height={12} width={80} />
                <SkeletonBlock height={12} width={80} />
              </div>
            </div>
          </Card>
          <Card>
            <div className="flex flex-col gap-2">
              <SkeletonBlock height={14} width={100} />
              <SkeletonBlock height={28} width={150} />
              <div className="flex gap-2 mt-2">
                <SkeletonBlock height={12} width={80} />
                <SkeletonBlock height={12} width={80} />
              </div>
            </div>
          </Card>
          <Card>
            <div className="flex flex-col gap-2">
              <SkeletonBlock height={14} width={100} />
              <SkeletonBlock height={28} width={150} />
              <SkeletonBlock height={12} width={120} className="mt-2" />
            </div>
          </Card>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-space-5">
          <Card className="h-[360px]">
            <SkeletonBlock height={20} width={160} className="mb-4" />
            <SkeletonBlock height={240} className="w-full" />
          </Card>
          <Card className="h-[360px]">
            <SkeletonBlock height={20} width={160} className="mb-4" />
            <SkeletonBlock height={240} className="w-full" />
          </Card>
        </div>
      </div>
    )
  }



  return (
    <div className="p-space-6 flex flex-col gap-space-5 max-w-[1600px] mx-auto">
      {/* Dashboard Top Header Control */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-space-3 border-b border-neutral-300 pb-space-4">
        <div>
          <h1 className="text-display text-neutral-900 tracking-tight">Overview Dashboard</h1>
          <p className="text-body text-neutral-500">Real-time insight into your operations.</p>
        </div>
        
        <div className="flex items-center gap-space-2 self-stretch sm:self-auto">
          {/* Refresh Button */}
          <button
            onClick={() => refetch()}
            disabled={isFetching}
            className="p-2 border border-neutral-300 rounded-sm hover:bg-neutral-100 transition-colors text-neutral-700 disabled:opacity-40"
            aria-label="Refresh metrics"
          >
            <RefreshCw size={16} className={isFetching ? 'animate-spin' : ''} />
          </button>

          {/* Period Toggle Selector */}
          <select
            value={period}
            onChange={e => setPeriod(e.target.value as '30d' | '90d' | '12m')}
            className="h-[36px] px-3 border border-neutral-300 rounded-sm text-body bg-neutral-0 text-neutral-700 focus:border-brand-primary focus:outline-none"
          >
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
            <option value="12m">Last 12 Months</option>
          </select>
        </div>
      </div>

      {/* Grid of KPI Panels */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-space-4">
        {/* Receivables Card */}
        <Card className="hover:border-brand-primary transition-all">
          <CardHeader className="mb-2 pb-0 border-none">
            <span className="text-small font-bold text-neutral-500 uppercase tracking-wider">Total Receivables</span>
          </CardHeader>
          <CardContent className="flex flex-col gap-1">
            <span className="text-display font-semibold text-neutral-900 tabular-nums">
              {formatCurrency((data?.receivables.current || 0) + (data?.receivables.overdue || 0))}
            </span>
            <div className="flex justify-between items-center text-small text-neutral-500 mt-2 border-t border-neutral-100 pt-2 font-mono">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-success" />
                Current: <strong className="text-neutral-700 tabular-nums">{formatCurrency(data?.receivables.current || 0)}</strong>
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-danger" />
                Overdue: <strong className="text-neutral-700 tabular-nums">{formatCurrency(data?.receivables.overdue || 0)}</strong>
              </span>
            </div>
            <Link
              to="/invoices"
              className="text-small font-medium text-brand-primary hover:text-brand-primary-hover flex items-center gap-1 mt-2 self-start"
            >
              <span>View invoice aging</span>
              <ArrowUpRight size={14} />
            </Link>
          </CardContent>
        </Card>

        {/* Payables Card */}
        <Card className="hover:border-brand-primary transition-all">
          <CardHeader className="mb-2 pb-0 border-none">
            <span className="text-small font-bold text-neutral-500 uppercase tracking-wider">Total Payables</span>
          </CardHeader>
          <CardContent className="flex flex-col gap-1">
            <span className="text-display font-semibold text-neutral-900 tabular-nums">
              {formatCurrency((data?.payables.current || 0) + (data?.payables.overdue || 0))}
            </span>
            <div className="flex justify-between items-center text-small text-neutral-500 mt-2 border-t border-neutral-100 pt-2 font-mono">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-success" />
                Current: <strong className="text-neutral-700 tabular-nums">{formatCurrency(data?.payables.current || 0)}</strong>
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-danger" />
                Overdue: <strong className="text-neutral-700 tabular-nums">{formatCurrency(data?.payables.overdue || 0)}</strong>
              </span>
            </div>
            <Link
              to="/bills"
              className="text-small font-medium text-brand-primary hover:text-brand-primary-hover flex items-center gap-1 mt-2 self-start"
            >
              <span>Manage bills</span>
              <ArrowUpRight size={14} />
            </Link>
          </CardContent>
        </Card>

        {/* Cash position card */}
        <Card className="hover:border-brand-primary transition-all">
          <CardHeader className="mb-2 pb-0 border-none">
            <span className="text-small font-bold text-neutral-500 uppercase tracking-wider">Net Cash Flow</span>
          </CardHeader>
          <CardContent className="flex flex-col gap-1">
            <span className="text-display font-semibold text-neutral-900 tabular-nums">
              {formatCurrency(netCashFlow)}
            </span>
            <div className="flex items-center gap-1.5 text-small text-neutral-500 mt-2 border-t border-neutral-100 pt-2">
              <TrendingUp size={14} className="text-success" />
              <span>Inflow: <strong>{formatCurrency(totalInflow)}</strong></span>
              <span className="text-neutral-300">|</span>
              <span>Outflow: <strong>{formatCurrency(totalOutflow)}</strong></span>
            </div>
            <Link
              to="/reports/cash-flow"
              className="text-small font-medium text-brand-primary hover:text-brand-primary-hover flex items-center gap-1 mt-2 self-start"
            >
              <span>View full cash flow statement</span>
              <ArrowUpRight size={14} />
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-space-5">
        {/* Cash Flow Line Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Cash Flow Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data?.cashFlow} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                  <defs>
                    <linearGradient id="inflowGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2C5F6F" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#2C5F6F" stopOpacity={0.0}/>
                    </linearGradient>
                    <linearGradient id="outflowGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#E8A33D" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#E8A33D" stopOpacity={0.0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                  <XAxis dataKey="date" stroke="#6B7280" fontSize={11} tickLine={false} />
                  <YAxis stroke="#6B7280" fontSize={11} tickLine={false} tickFormatter={v => `$${v / 1000}k`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: 12, paddingTop: 10 }} />
                  <Area
                    name="Inflow (Sales/Receipts)"
                    type="monotone"
                    dataKey="inflow"
                    stroke="#2C5F6F"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#inflowGrad)"
                  />
                  <Area
                    name="Outflow (Expenses/Bills)"
                    type="monotone"
                    dataKey="outflow"
                    stroke="#E8A33D"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#outflowGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Income vs Expenses Bar Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Income vs Expenses Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data?.incomeVsExpense} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                  <XAxis dataKey="date" stroke="#6B7280" fontSize={11} tickLine={false} />
                  <YAxis stroke="#6B7280" fontSize={11} tickLine={false} tickFormatter={v => `$${v / 1000}k`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: 12, paddingTop: 10 }} />
                  <Bar name="Operating Income" dataKey="income" fill="#2C5F6F" radius={[4, 4, 0, 0]} />
                  <Bar name="Operating Expense" dataKey="expense" fill="#C4392B" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Row 3: Account Balances & Top Expenses & Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-space-5">
        {/* Bank & Credit Card Balances */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Accounts & Balances</CardTitle>
            <Link to="/banking" className="text-small text-brand-primary hover:text-brand-primary-hover font-medium">
              Manage banking
            </Link>
          </CardHeader>
          <CardContent className="flex flex-col gap-space-3 mt-space-1">
            {data?.bankBalances.map(acc => (
              <div
                key={acc.id}
                onClick={() => navigate(`/banking/${acc.id}`)}
                className="flex justify-between items-center p-space-3 border border-neutral-300 rounded-sm hover:border-brand-primary cursor-pointer transition-all bg-neutral-0"
              >
                <div className="flex flex-col">
                  <span className="text-body font-semibold text-neutral-900">{acc.name}</span>
                  <span className="text-small text-neutral-500 font-mono">{acc.accountNumber}</span>
                </div>
                <span
                  className={cn(
                    'text-body font-semibold tabular-nums',
                    acc.balance < 0 ? 'text-danger' : 'text-neutral-900'
                  )}
                >
                  {formatCurrency(acc.balance)}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Top Expenses Donut Composition */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Top Expenses composition</CardTitle>
            <Link to="/expenses" className="text-small text-brand-primary hover:text-brand-primary-hover font-medium">
              View expense history
            </Link>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center">
            <div className="h-[200px] w-full relative flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data?.topExpenses}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="amount"
                  >
                    {data?.topExpenses.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: unknown) => [formatCurrency(Number(value || 0)), 'Spend']}
                    contentStyle={{ borderRadius: '8px', border: '1px solid #D1D5DB' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-small font-bold text-neutral-500 uppercase">Total Spend</span>
                <span className="text-h2 font-semibold text-neutral-950 font-mono">
                  {formatCurrency(data?.topExpenses.reduce((sum, item) => sum + item.amount, 0) || 0)}
                </span>
              </div>
            </div>
            {/* Color Legend Indicators */}
            <div className="grid grid-cols-2 gap-x-space-4 gap-y-1 w-full text-small text-neutral-700 mt-2">
              {data?.topExpenses.map((item, idx) => (
                <div key={idx} className="flex items-center gap-1.5 truncate">
                  <span
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: CHART_COLORS[idx % CHART_COLORS.length] }}
                  />
                  <span className="truncate">{item.category}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Getting Started Checklist */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Getting Started Checklist</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-space-3 mt-space-1">
            <div
              onClick={() => toggleChecklistItem('profile')}
              className="flex items-start gap-space-3 p-2 hover:bg-neutral-100 rounded-sm cursor-pointer transition-colors"
            >
              {checklist.profile ? (
                <CheckSquare className="text-brand-primary mt-0.5" size={18} />
              ) : (
                <Square className="text-neutral-500 mt-0.5" size={18} />
              )}
              <div>
                <p className={cn('text-body font-semibold', checklist.profile && 'line-through text-neutral-500')}>
                  Configure Organization Profile
                </p>
                <p className="text-small text-neutral-500">Add settings, logo and preferences</p>
              </div>
            </div>

            <div
              onClick={() => {
                toggleChecklistItem('customer')
                navigate('/customers')
              }}
              className="flex items-start gap-space-3 p-2 hover:bg-neutral-100 rounded-sm cursor-pointer transition-colors"
            >
              {checklist.customer ? (
                <CheckSquare className="text-brand-primary mt-0.5" size={18} />
              ) : (
                <Square className="text-neutral-500 mt-0.5" size={18} />
              )}
              <div>
                <p className={cn('text-body font-semibold', checklist.customer && 'line-through text-neutral-500')}>
                  Add your first Customer
                </p>
                <p className="text-small text-neutral-500">Record customer directory profiles</p>
              </div>
            </div>

            <div
              onClick={() => {
                toggleChecklistItem('vendor')
                navigate('/vendors')
              }}
              className="flex items-start gap-space-3 p-2 hover:bg-neutral-100 rounded-sm cursor-pointer transition-colors"
            >
              {checklist.vendor ? (
                <CheckSquare className="text-brand-primary mt-0.5" size={18} />
              ) : (
                <Square className="text-neutral-500 mt-0.5" size={18} />
              )}
              <div>
                <p className={cn('text-body font-semibold', checklist.vendor && 'line-through text-neutral-500')}>
                  Add your first Vendor
                </p>
                <p className="text-small text-neutral-500">Create vendor profiles for bill tracking</p>
              </div>
            </div>

            <div
              onClick={() => {
                toggleChecklistItem('estimate')
                navigate('/estimates/new')
              }}
              className="flex items-start gap-space-3 p-2 hover:bg-neutral-100 rounded-sm cursor-pointer transition-colors"
            >
              {checklist.estimate ? (
                <CheckSquare className="text-brand-primary mt-0.5" size={18} />
              ) : (
                <Square className="text-neutral-500 mt-0.5" size={18} />
              )}
              <div>
                <p className={cn('text-body font-semibold', checklist.estimate && 'line-through text-neutral-500')}>
                  Issue a test Estimate
                </p>
                <p className="text-small text-neutral-500">Draft your first quote proposal</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
