export const UserRouteApi = {
  search: '/admin/api/v1/user/search',
  default: '/admin/api/v1/user',
  getOne: (id: string) => `/admin/api/v1/user/${id}`,
  getOneName: `/admin/api/v1/user/*`,
  filter: '/admin/api/v1/user/search',
  getStats: '/admin/api/v1/user/stats',
}
