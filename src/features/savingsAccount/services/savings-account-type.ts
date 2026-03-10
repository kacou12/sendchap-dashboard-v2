export interface SavingsAccountType {
  id: string
  name: string
  duration: number
  annual_rate: number
  min_amount: number
  description: string
  active: boolean
}

export interface SavingsAccountCountry {
  id: string
  name: string
  flag: string
  iso_code: string
}

export interface SavingsAccountUser {
  id: string
  firstname: string
  lastname: string
  phone: string
  country: SavingsAccountCountry
}

export interface SavingsTransaction {
  id: string
  date: string
  type: 'creation' | 'depot' | 'interets' | 'cloture'
  description: string
  amount: number
}

export interface SavingsAccountClient {
  id: string
  coffre_id: string
  user_id: string
  user: SavingsAccountUser
  type: SavingsAccountType
  initial_amount: number
  complements: number
  total_amount: number
  interests_earned: number
  start_date: string
  end_date: string
  days_remaining: number
  days_elapsed: number
  progress: number
  status: 'active' | 'completed' | 'suspended'
  transactions: SavingsTransaction[]
}

export interface SavingsAccountStats {
  total_coffres: number
  coffres_actifs: number
  total_depots: number
  interests_verses: number
  taux_moyen: number
}
