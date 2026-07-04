import * as React from 'react'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import LoginPage from './routes/login'
import SignupPage from './routes/signup'
import ForgotPasswordPage from './routes/forgot-password'
import { ProtectedRoute } from '@/features/auth/components/ProtectedRoute'
import { AppShell } from '@/shared/components/layout/AppShell'

// Route page imports
import DashboardPage from './routes/dashboard/index'
import CustomersPage from './routes/customers/index'
import CustomerDetailPage from './routes/customers/detail'
import VendorsPage from './routes/vendors/index'
import VendorDetailPage from './routes/vendors/detail'
import EstimatesPage from './routes/estimates/index'
import EstimateDetailPage from './routes/estimates/detail'
import NewEstimatePage from './routes/estimates/new'
import InvoicesPage from './routes/invoices/index'
import InvoiceDetailPage from './routes/invoices/detail'
import NewInvoicePage from './routes/invoices/new'
import PaymentsPage from './routes/payments/index'
import PaymentDetailPage from './routes/payments/detail'
import CreditNotesPage from './routes/credit-notes/index'
import CreditNoteDetailPage from './routes/credit-notes/detail'
import ExpensesPage from './routes/expenses/index'
import ExpenseDetailPage from './routes/expenses/detail'
import PurchaseOrdersPage from './routes/purchase-orders/index'
import PurchaseOrderDetailPage from './routes/purchase-orders/detail'
import BillsPage from './routes/bills/index'
import BillDetailPage from './routes/bills/detail'
import BankingPage from './routes/banking/index'
import ItemsPage from './routes/items/index'
import ItemDetailPage from './routes/items/detail'
import InventoryPage from './routes/inventory/index'
import ProjectsPage from './routes/projects/index'
import ProjectDetailPage from './routes/projects/detail'
import TimeTrackingPage from './routes/time-tracking/index'
import ReportsPage from './routes/reports/index'
import ReportDetailPage from './routes/reports/detail'
import TaxesPage from './routes/taxes/index'
import AutomationPage from './routes/automation/index'
import IntegrationsPage from './routes/integrations/index'
import SettingsPage from './routes/settings/index'
import RolesPage from './routes/roles/index'
import AuditLogPage from './routes/audit-log/index'

const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/signup',
    element: <SignupPage />,
  },
  {
    path: '/forgot-password',
    element: <ForgotPasswordPage />,
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <AppShell />
      </ProtectedRoute>
    ),
    children: [
      {
        path: '',
        element: <Navigate to="/dashboard" replace />,
      },
      {
        path: 'dashboard',
        element: <DashboardPage />,
      },
      {
        path: 'customers',
        element: <CustomersPage />,
      },
      {
        path: 'customers/:id',
        element: <CustomerDetailPage />,
      },
      {
        path: 'vendors',
        element: <VendorsPage />,
      },
      {
        path: 'vendors/:id',
        element: <VendorDetailPage />,
      },
      {
        path: 'estimates',
        element: <EstimatesPage />,
      },
      {
        path: 'estimates/:id',
        element: <EstimateDetailPage />,
      },
      {
        path: 'estimates/new',
        element: <NewEstimatePage />,
      },
      {
        path: 'invoices',
        element: <InvoicesPage />,
      },
      {
        path: 'invoices/:id',
        element: <InvoiceDetailPage />,
      },
      {
        path: 'invoices/new',
        element: <NewInvoicePage />,
      },
      {
        path: 'payments-received',
        element: <PaymentsPage />,
      },
      {
        path: 'payments-received/:id',
        element: <PaymentDetailPage />,
      },
      {
        path: 'credit-notes',
        element: <CreditNotesPage />,
      },
      {
        path: 'credit-notes/:id',
        element: <CreditNoteDetailPage />,
      },
      {
        path: 'expenses',
        element: <ExpensesPage />,
      },
      {
        path: 'expenses/:id',
        element: <ExpenseDetailPage />,
      },
      {
        path: 'purchase-orders',
        element: <PurchaseOrdersPage />,
      },
      {
        path: 'purchase-orders/:id',
        element: <PurchaseOrderDetailPage />,
      },
      {
        path: 'bills',
        element: <BillsPage />,
      },
      {
        path: 'bills/:id',
        element: <BillDetailPage />,
      },
      {
        path: 'banking',
        element: <BankingPage />,
      },
      {
        path: 'banking/:accountId',
        element: <BankingPage />,
      },
      {
        path: 'items',
        element: <ItemsPage />,
      },
      {
        path: 'items/:id',
        element: <ItemDetailPage />,
      },
      {
        path: 'inventory',
        element: <InventoryPage />,
      },
      {
        path: 'projects',
        element: <ProjectsPage />,
      },
      {
        path: 'projects/:id',
        element: <ProjectDetailPage />,
      },
      {
        path: 'time-tracking',
        element: <TimeTrackingPage />,
      },
      {
        path: 'reports',
        element: <ReportsPage />,
      },
      {
        path: 'reports/:reportKey',
        element: <ReportDetailPage />,
      },
      {
        path: 'taxes',
        element: <TaxesPage />,
      },
      {
        path: 'automation',
        element: <AutomationPage />,
      },
      {
        path: 'integrations',
        element: <IntegrationsPage />,
      },
      {
        path: 'settings/*',
        element: <SettingsPage />,
      },
      {
        path: 'roles',
        element: <RolesPage />,
      },
      {
        path: 'audit-log',
        element: <AuditLogPage />,
      },
      {
        path: '*',
        element: <Navigate to="/dashboard" replace />,
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/dashboard" replace />,
  },
])

export const AppRouter: React.FC = () => {
  return <RouterProvider router={router} />
}
