import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import type { AdminPolicyResponse } from '../services/auth-type'
import { useAuthStore } from '../stores/useAuthStore'
import type { AuthResponse } from '../services/auth-type'

function createMockUser(overrides: Partial<AuthResponse> = {}): AuthResponse {
  return {
    id: 'user-1',
    x_id: 'xid-1',
    firstname: 'Jean',
    lastname: 'Dupont',
    has_pin: false,
    email: 'jean.dupont@sendchap.com',
    avatar: '',
    phone: '0700000000',
    phone_verified: true,
    email_verified: true,
    verification_status: 'verified',
    reward_amount: 0,
    accepted_tos: true,
    role_id: 'role-admin',
    role_name: 'admin',
    created_at: '2024-01-01',
    validated_phone_numbers: [],
    ...overrides,
  }
}

describe('useAuthStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  describe('setUser', () => {
    it("met à jour l'utilisateur dans le store", () => {
      const store = useAuthStore()
      const user = createMockUser()

      store.setUser(user)

      expect(store.user).toEqual(user)
    })
  })

  describe('isSuperAdmin', () => {
    it('retourne true si role_name est "super_admin"', () => {
      const store = useAuthStore()
      store.setUser(createMockUser({ role_name: 'super_admin' }))

      expect(store.isSuperAdmin).toBe(true)
    })

    it('retourne false si role_name n\'est pas "super_admin"', () => {
      const store = useAuthStore()
      store.setUser(createMockUser({ role_name: 'admin' }))

      expect(store.isSuperAdmin).toBe(false)
    })

    it("retourne false si aucun utilisateur n'est connecté", () => {
      const store = useAuthStore()

      expect(store.isSuperAdmin).toBe(false)
    })
  })

  describe('fullName', () => {
    it('retourne le prénom et nom concaténés', () => {
      const store = useAuthStore()
      store.setUser(createMockUser({ firstname: 'Marie', lastname: 'Curie' }))

      expect(store.fullName()).toBe('Marie Curie')
    })

    it('retourne "undefined undefined" si prénom et nom sont absents', () => {
      const store = useAuthStore()
      store.setUser(createMockUser({ firstname: undefined, lastname: undefined }))

      expect(store.fullName()).toBe('undefined undefined')
    })
  })

  describe('logout', () => {
    it('remet user à null après déconnexion', () => {
      const store = useAuthStore()
      store.setUser(createMockUser())

      store.logout()

      expect(store.user).toBeNull()
    })
  })

  describe('setAdminPolicies', () => {
    it('met à jour les politiques dans le store', () => {
      const store = useAuthStore()
      const policies: AdminPolicyResponse[] = [
        { action: 'GET', object: '/admin/api/v1/users', subject: 'admin' },
        { action: 'POST', object: '/admin/api/v1/users', subject: 'admin' },
      ]

      store.setAdminPolicies(policies)

      expect(store.userPolicies).toEqual(policies)
    })
  })

  describe('hasActionPermission', () => {
    it("retourne true si l'utilisateur est super_admin, quelle que soit la permission", () => {
      const store = useAuthStore()
      store.setUser(createMockUser({ role_name: 'super_admin' }))
      store.setAdminPolicies([])

      expect(store.hasActionPermission({ v1_object: "n'importe-quoi", v2_action: 'GET' })).toBe(
        true,
      )
    })

    it('retourne false pour un admin sans politique correspondante', () => {
      const store = useAuthStore()
      store.setUser(createMockUser({ role_name: 'admin' }))
      store.setAdminPolicies([])

      expect(
        store.hasActionPermission({ v1_object: '/admin/api/v1/users', v2_action: 'DELETE' }),
      ).toBe(false)
    })
  })

  describe('hasAuthority', () => {
    it("retourne true si l'utilisateur est super_admin", () => {
      const store = useAuthStore()
      store.setUser(createMockUser({ role_name: 'super_admin' }))

      expect(store.hasAuthority('dashboard')).toBe(true)
    })

    it("retourne false si l'utilisateur n'a aucune politique", () => {
      const store = useAuthStore()
      store.setUser(createMockUser({ role_name: 'admin' }))
      store.setAdminPolicies([])

      expect(store.hasAuthority('unknown-route')).toBe(false)
    })
  })
})
