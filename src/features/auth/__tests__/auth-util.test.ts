import { beforeEach, describe, expect, it } from 'vitest'
import { Authentication } from '../services/auth-constants'
import {
  destroySensitiveInfo,
  getAccessToken,
  getBearerToken,
  getProviderColor,
  getRefreshToken,
  saveToken,
  setAccessToken,
  setDefaultProviderColor,
  setRefreshToken,
} from '../services/auth-util'

describe('auth-util', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  describe('setAccessToken / getAccessToken', () => {
    it("sauvegarde et retourne le token d'accès", () => {
      setAccessToken('test-token-123')
      expect(getAccessToken()).toBe('test-token-123')
    })

    it('retourne null si aucun token en localStorage', () => {
      expect(getAccessToken()).toBeNull()
    })

    it('écrase un token existant', () => {
      setAccessToken('ancien-token')
      setAccessToken('nouveau-token')
      expect(getAccessToken()).toBe('nouveau-token')
    })
  })

  describe('setRefreshToken / getRefreshToken', () => {
    it('sauvegarde et retourne le refresh token', () => {
      setRefreshToken('refresh-abc')
      expect(getRefreshToken()).toBe('refresh-abc')
    })

    it('retourne null si aucun refresh token', () => {
      expect(getRefreshToken()).toBeNull()
    })
  })

  describe('getBearerToken', () => {
    it('retourne "Bearer <token>" quand un token est présent', () => {
      setAccessToken('mon-token')
      expect(getBearerToken()).toBe('Bearer mon-token')
    })

    it('retourne "Bearer null" si aucun token', () => {
      expect(getBearerToken()).toBe('Bearer null')
    })
  })

  describe('saveToken', () => {
    it("sauvegarde le token d'accès dans localStorage", () => {
      saveToken('access-xyz')
      expect(localStorage.getItem(Authentication.AccessToken)).toBe('access-xyz')
    })
  })

  describe('destroySensitiveInfo', () => {
    it("supprime le token d'accès, de rafraîchissement et la durée d'expiration", () => {
      localStorage.setItem(Authentication.AccessToken, 'access-token')
      localStorage.setItem(Authentication.RefreshToken, 'refresh-token')
      localStorage.setItem(Authentication.ExpiryIn, '3600')

      destroySensitiveInfo()

      expect(localStorage.getItem(Authentication.AccessToken)).toBeNull()
      expect(localStorage.getItem(Authentication.RefreshToken)).toBeNull()
      expect(localStorage.getItem(Authentication.ExpiryIn)).toBeNull()
    })

    it("ne jette pas d'erreur si localStorage est déjà vide", () => {
      expect(() => destroySensitiveInfo()).not.toThrow()
    })
  })

  describe('getProviderColor / setDefaultProviderColor', () => {
    it("retourne null si la couleur du provider n'existe pas", () => {
      expect(getProviderColor('wave')).toBeNull()
    })

    it('retourne la couleur stockée en utilisant la clé en minuscules', () => {
      localStorage.setItem('wave', '#FF0000')
      expect(getProviderColor('WAVE')).toBe('#FF0000')
    })

    it('setDefaultProviderColor sauvegarde la couleur hexadécimale', () => {
      setDefaultProviderColor('orange', '#FFA500')
      expect(localStorage.getItem('orange')).toBe('#FFA500')
    })
  })
})
