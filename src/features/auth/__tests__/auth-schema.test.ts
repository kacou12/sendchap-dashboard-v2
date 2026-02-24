import { describe, expect, it } from 'vitest'
import { loginSchema } from '../services/auth-schema'

describe('loginSchema', () => {
  it('valide un email et un mot de passe corrects', () => {
    const result = loginSchema.safeParse({
      email: 'admin@sendchap.com',
      password: 'monmotdepasse',
    })
    expect(result.success).toBe(true)
  })

  it('rejette un email invalide', () => {
    const result = loginSchema.safeParse({
      email: 'pas-un-email',
      password: 'monmotdepasse',
    })
    expect(result.success).toBe(false)
    if (!result.success) {
      const emailError = result.error.issues.find((i) => i.path[0] === 'email')
      expect(emailError?.message).toBe("Le format de l'adresse email est invalide")
    }
  })

  it('rejette un mot de passe vide', () => {
    const result = loginSchema.safeParse({
      email: 'admin@sendchap.com',
      password: '',
    })
    expect(result.success).toBe(false)
    if (!result.success) {
      const passwordError = result.error.issues.find((i) => i.path[0] === 'password')
      expect(passwordError?.message).toBe('Le mot de passe ne peut pas être vide')
    }
  })

  it('rejette un email vide', () => {
    const result = loginSchema.safeParse({
      email: '',
      password: 'monpassword',
    })
    expect(result.success).toBe(false)
  })

  it('rejette si les deux champs sont absents', () => {
    const result = loginSchema.safeParse({})
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.length).toBeGreaterThanOrEqual(2)
    }
  })

  it('accepte des emails avec différents domaines', () => {
    const emails = ['user@example.org', 'test.user@company.fr', 'admin+tag@subdomain.io']
    for (const email of emails) {
      const result = loginSchema.safeParse({ email, password: 'password123' })
      expect(result.success).toBe(true)
    }
  })
})
