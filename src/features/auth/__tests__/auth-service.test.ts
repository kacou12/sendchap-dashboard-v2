import { beforeEach, describe, expect, it, vi } from 'vitest'

// Mocks déclarés AVANT les imports des modules testés
vi.mock('../services/auth-api', () => ({
  loginApi: vi.fn(),
  logoutApi: vi.fn(),
  fetchAdminPoliciesByRoleIdApi: vi.fn(),
  refreshTokenApi: vi.fn(),
}))

vi.mock('../services/auth-util', () => ({
  saveToken: vi.fn(),
  destroySensitiveInfo: vi.fn(),
  getBearerToken: vi.fn(() => 'Bearer mock-token'),
}))

vi.mock('vue-toastification', () => ({
  useToast: vi.fn(() => ({
    error: vi.fn(),
    success: vi.fn(),
  })),
}))

vi.mock('@/core/router/router.index', () => ({
  default: {
    push: vi.fn(),
  },
}))

vi.mock('@/core/constants/app-route', () => ({
  AppRoute: {
    LOGIN: { name: 'login', path: '/login', v1_object: null },
  },
}))

import { useToast } from 'vue-toastification'
import { fetchAdminPoliciesByRoleIdApi, loginApi, logoutApi } from '../services/auth-api'
import { fetchAdminPoliciesByRoleId, loginWithCredential, logout } from '../services/auth-service'
import { destroySensitiveInfo, saveToken } from '../services/auth-util'

describe('auth-service', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('loginWithCredential', () => {
    it('sauvegarde le token et retourne les données en cas de succès', async () => {
      const mockResponse = {
        data: {
          data: { access_token: 'new-access-token', user: { id: '1' } },
          msg: 'OK',
        },
      }
      ;(loginApi as ReturnType<typeof vi.fn>).mockResolvedValue(mockResponse)

      const result = await loginWithCredential({
        email: 'admin@sendchap.com',
        password: 'password123',
      })

      expect(loginApi).toHaveBeenCalledWith({
        email: 'admin@sendchap.com',
        password: 'password123',
      })
      expect(saveToken).toHaveBeenCalledWith('new-access-token')
      expect(result).toEqual(mockResponse.data)
    })

    it("affiche une toast d'erreur avec le message API en cas d'échec", async () => {
      const mockToastError = vi.fn()
      ;(useToast as ReturnType<typeof vi.fn>).mockReturnValue({
        error: mockToastError,
        success: vi.fn(),
      })

      const mockError = {
        response: { data: { msg: 'Identifiants invalides' } },
      }
      ;(loginApi as ReturnType<typeof vi.fn>).mockRejectedValue(mockError)

      await loginWithCredential({ email: 'wrong@test.com', password: 'wrongpassword' })

      expect(mockToastError).toHaveBeenCalledWith('Identifiants invalides')
    })

    it("affiche un message par défaut si pas de message dans la réponse d'erreur", async () => {
      const mockToastError = vi.fn()
      ;(useToast as ReturnType<typeof vi.fn>).mockReturnValue({
        error: mockToastError,
        success: vi.fn(),
      })
      ;(loginApi as ReturnType<typeof vi.fn>).mockRejectedValue(new Error('Network error'))

      await loginWithCredential({ email: 'test@test.com', password: 'password' })

      expect(mockToastError).toHaveBeenCalledWith("Quelque chose s'est mal passé")
    })
  })

  describe('logout', () => {
    it('appelle logoutApi et destroySensitiveInfo en cas de succès', async () => {
      ;(logoutApi as ReturnType<typeof vi.fn>).mockResolvedValue({})

      await logout()

      expect(logoutApi).toHaveBeenCalledTimes(1)
      expect(destroySensitiveInfo).toHaveBeenCalledTimes(1)
    })

    it("appelle destroySensitiveInfo même en cas d'erreur réseau", async () => {
      ;(logoutApi as ReturnType<typeof vi.fn>).mockRejectedValue(new Error('Network error'))

      await logout()

      expect(destroySensitiveInfo).toHaveBeenCalledTimes(1)
    })
  })

  describe('fetchAdminPoliciesByRoleId', () => {
    it('retourne les données de politique en cas de succès', async () => {
      const mockData = {
        items: [{ action: 'GET', object: '/admin/api/v1/users', subject: 'admin' }],
        total: 1,
        has_next: false,
      }
      const mockResponse = { data: mockData }
      ;(fetchAdminPoliciesByRoleIdApi as ReturnType<typeof vi.fn>).mockResolvedValue(mockResponse)

      const result = await fetchAdminPoliciesByRoleId('role-id-123')

      expect(fetchAdminPoliciesByRoleIdApi).toHaveBeenCalledWith('role-id-123')
      expect(result).toEqual(mockData)
    })

    it("lance une erreur en cas d'échec", async () => {
      const mockError = { response: { data: { message: 'Rôle introuvable' } } }
      ;(fetchAdminPoliciesByRoleIdApi as ReturnType<typeof vi.fn>).mockRejectedValue(mockError)

      await expect(fetchAdminPoliciesByRoleId('invalid-role')).rejects.toThrow('Rôle introuvable')
    })
  })
})
