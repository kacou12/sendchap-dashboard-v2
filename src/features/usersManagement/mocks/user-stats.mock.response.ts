import type { UsersStatsResponse } from '../services/user-type'

export const UsersStatsMockResponse: SuccessResponse<UsersStatsResponse> | undefined = {
  code: 200,
  msg: 'OK',
  data: {
    count_users: 305654,
    count_users_in_progress: 499,
    count_users_unverified: 294323,
    count_users_verified: 9805,
    current_month_users_count: 9433,
    daily_stats: [
      {
        date: '2026-01-13',
        day_name: 'Tuesday  ',
        user_count: 412,
      },
      {
        date: '2026-01-12',
        day_name: 'Monday   ',
        user_count: 914,
      },
      {
        date: '2026-01-11',
        day_name: 'Sunday   ',
        user_count: 796,
      },
      {
        date: '2026-01-10',
        day_name: 'Saturday ',
        user_count: 603,
      },
      {
        date: '2026-01-09',
        day_name: 'Friday   ',
        user_count: 597,
      },
      {
        date: '2026-01-08',
        day_name: 'Thursday ',
        user_count: 661,
      },
      {
        date: '2026-01-07',
        day_name: 'Wednesday',
        user_count: 706,
      },
      {
        date: '2026-01-06',
        day_name: 'Tuesday  ',
        user_count: 715,
      },
    ],
    last_day_users_count: 914,
    last_month_users_count: 23768,
    monthly_stats: [
      {
        month: 'January  ',
        user_count: 9433,
        year: 2026,
      },
      {
        month: 'December ',
        user_count: 23768,
        year: 2025,
      },
      {
        month: 'November ',
        user_count: 28780,
        year: 2025,
      },
      {
        month: 'October  ',
        user_count: 25384,
        year: 2025,
      },
      {
        month: 'September',
        user_count: 32677,
        year: 2025,
      },
      {
        month: 'August   ',
        user_count: 25251,
        year: 2025,
      },
      {
        month: 'July     ',
        user_count: 32105,
        year: 2025,
      },
      {
        month: 'June     ',
        user_count: 28471,
        year: 2025,
      },
      {
        month: 'May      ',
        user_count: 13250,
        year: 2025,
      },
      {
        month: 'April    ',
        user_count: 14040,
        year: 2025,
      },
      {
        month: 'March    ',
        user_count: 16204,
        year: 2025,
      },
      {
        month: 'February ',
        user_count: 10395,
        year: 2025,
      },
      {
        month: 'January  ',
        user_count: 14327,
        year: 2025,
      },
    ],
    today_users_count: 412,
  },
}
