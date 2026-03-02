export const TransactionRoutesApi = {
  default: '/admin/api/v1/transaction',
  getOne: (id: string) => `/admin/api/v1/transaction/${id}`,
  getOneName: `/admin/api/v1/transaction/search/*`,
  updateStatus: (attempt_id: string) => `/admin/api/v1/transaction/attempt/${attempt_id}/status`, // /admin/api/v1/transaction/attempt/${attempt_id}/status
  // `/admin/api/v1/transaction/${id}/status`,
  relaunchTransaction: (id: string) => `/admin/api/v1/transaction/${id}/relaunch`,
  relaunchTransactionName: `/admin/api/v1/transaction/*/relaunch`,
  updateStatusName: `/admin/api/v1/transaction/*/status`,
  filter: '/admin/api/v1/transaction/search',
  filterReport: '/admin/api/v1/exports',
  filterExport: 'admin/api/v1/transaction/export',
  createExportDaily: 'admin/api/v1/exports/daily',
  getStatus: (id: string) => `/admin/api/v1/exports/${id}/status`,
}
