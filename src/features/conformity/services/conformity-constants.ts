export const ConformityRouteApi = {
  kyc: '/admin/api/v1/conformity/kyc',
  kycUpdate: (id: string) => `/admin/api/v1/conformity/kyc/${id}`,
  aml: '/admin/api/v1/conformity/aml',
  amlUpdate: (id: string) => `/admin/api/v1/conformity/aml/${id}`,
} as const
