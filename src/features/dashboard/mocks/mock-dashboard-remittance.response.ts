import type { DashboardRemittanceResponse } from '../services/dashboard-remittance-type'

export const dashboardRemittanceMockResponse: DashboardRemittanceResponse = {
  period: 'today',
  date_range: {
    start: '2025-01-13',
    end: '2025-01-13',
  },
  total_stats: {
    total_collected_euro: 165750.5,
    total_transferred_cfa: 93350000, // ~142k EUR en CFA
  },
  countries: {
    collect: [
      {
        country_id: '1',
        country_name: 'France',
        country_code: 'FR',
        total_amount_euro: 98500.25,
        total_count: 245,
        percentage: 59.43,
        country_flag_url: 'https://flagcdn.com/fr.svg',
      },
      {
        country_id: '2',
        country_name: 'Belgique',
        country_code: 'BE',
        total_amount_euro: 67250.25,
        total_count: 178,
        percentage: 40.57,
        country_flag_url: 'https://flagcdn.com/be.svg',
      },
    ],
    transfer: [
      {
        country_id: '3',
        country_name: 'Burkina Faso',
        country_code: 'BF',
        total_amount_cfa: 27000000,
        total_count: 120,
        percentage: 30.0,
        country_flag_url: 'https://flagcdn.com/bf.svg',
      },
      {
        country_id: '4',
        country_name: "Côte d'Ivoire",
        country_code: 'CI',
        total_amount_cfa: 36900000,
        total_count: 165,
        percentage: 41.0,
        country_flag_url: 'https://flagcdn.com/ci.svg',
      },
      {
        country_id: '5',
        country_name: 'Togo',
        country_code: 'TG',
        total_amount_cfa: 9900000,
        total_count: 85,
        percentage: 11.0,
        country_flag_url: 'https://flagcdn.com/tg.svg',
      },
      {
        country_id: '6',
        country_name: 'Bénin',
        country_code: 'BJ',
        total_amount_cfa: 16200000,
        total_count: 95,
        percentage: 18.0,
        country_flag_url: 'https://flagcdn.com/bj.svg',
      },
    ],
  },
}
