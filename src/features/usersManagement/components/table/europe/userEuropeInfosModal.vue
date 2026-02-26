<template>
  <div class="font-worksans">
    <!-- Header -->
    <section class="flex items-center justify-between mb-6">
      <h2 class="text-lg font-semibold text-neutral-10">Informations du Compte</h2>
    </section>

    <!-- Profile section -->
    <section class="flex flex-col items-center gap-2 mb-6">
      <div
        class="w-16 h-16 rounded-full bg-primary-40 flex items-center justify-center text-white text-xl font-semibold"
      >
        {{ initials }}
      </div>
      <div class="text-center">
        <p class="text-base font-semibold text-neutral-10">{{ fullName }}</p>
        <p class="text-sm text-neutral-40">{{ userRemittance.email ?? 'N/A' }}</p>
      </div>
      <span
        :class="[
          'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium',
          verificationBadge.bg,
          verificationBadge.text,
        ]"
      >
        <span v-if="verificationBadge.icon">{{ verificationBadge.icon }}</span>
        {{ verificationBadge.label }}
      </span>
    </section>

    <!-- Separator -->
    <div class="border-t border-neutral-70 mb-5"></div>

    <!-- Info grid -->
    <section class="grid grid-cols-2 gap-x-6 gap-y-4 mb-6">
      <!-- Téléphone -->
      <div>
        <p class="text-xs text-neutral-40 mb-1">Téléphone</p>
        <p class="text-sm font-medium text-neutral-10">{{ userRemittance.phone ?? 'N/A' }}</p>
      </div>

      <!-- Pays -->
      <div>
        <p class="text-xs text-neutral-40 mb-1">Pays</p>
        <div class="flex items-center gap-2">
          <img
            v-if="userRemittance.country?.iso_code"
            :src="`https://flagcdn.com/16x12/${userRemittance.country.iso_code.toLowerCase()}.png`"
            :alt="userRemittance.country.name"
            class="w-5 h-3.5 object-cover rounded-sm"
          />
          <span class="text-sm font-medium text-neutral-10">{{
            userRemittance.country?.name ?? 'N/A'
          }}</span>
        </div>
      </div>

      <!-- Date d'inscription -->
      <div>
        <p class="text-xs text-neutral-40 mb-1">Date d'inscription</p>
        <p class="text-sm font-medium text-neutral-10">
          {{ formatDisplayDate(userRemittance.created_at) }}
        </p>
      </div>

      <!-- Dernière connexion -->
      <div>
        <p class="text-xs text-neutral-40 mb-1">Dernière connexion</p>
        <p class="text-sm font-medium text-neutral-10">
          {{ formatDisplayDate(userRemittance.last_login) }}
        </p>
      </div>

      <!-- Statut -->
      <div>
        <p class="text-xs text-neutral-40 mb-1">Statut</p>
        <span
          :class="[
            'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium',
            statusBadge.bg,
            statusBadge.text,
          ]"
        >
          {{ statusBadge.label }}
        </span>
      </div>

      <!-- KYC -->
      <div>
        <p class="text-xs text-neutral-40 mb-1">KYC</p>
        <span
          :class="[
            'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium',
            kycBadge.bg,
            kycBadge.text,
          ]"
        >
          <span>{{ kycBadge.icon }}</span>
          {{ kycBadge.label }}
        </span>
      </div>
    </section>

    <!-- Separator -->
    <div class="border-t border-neutral-70 mb-5"></div>

    <!-- Statistiques Financières -->
    <section>
      <h3 class="text-sm font-semibold text-neutral-10 mb-3">Statistiques Financières</h3>
      <div class="grid grid-cols-2 gap-4">
        <!-- Volume Total -->
        <div class="flex items-center gap-3 rounded-lg border border-neutral-70 p-3">
          <div
            class="w-10 h-10 rounded-lg bg-primary-90 flex items-center justify-center text-primary-40"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.41 16.09V20h-2.67v-1.93c-1.71-.36-3.16-1.46-3.27-3.4h1.96c.1 1.05.82 1.87 2.65 1.87 1.96 0 2.4-.98 2.4-1.59 0-.83-.44-1.61-2.67-2.14-2.48-.6-4.18-1.62-4.18-3.67 0-1.72 1.39-2.84 3.11-3.21V4h2.67v1.95c1.86.45 2.79 1.86 2.85 3.39H14.3c-.05-1.11-.64-1.87-2.22-1.87-1.5 0-2.4.68-2.4 1.64 0 .84.65 1.39 2.67 1.94s4.18 1.36 4.18 3.85c0 1.89-1.44 2.98-3.12 3.19z"
                fill="currentColor"
              />
            </svg>
          </div>
          <div>
            <p class="text-xs text-neutral-40">Volume Total</p>
            <p class="text-sm font-semibold text-neutral-10">
              {{ formatVolume(userRemittance.total_volume) }}
            </p>
          </div>
        </div>

        <!-- Transactions -->
        <div class="flex items-center gap-3 rounded-lg border border-neutral-70 p-3">
          <div
            class="w-10 h-10 rounded-lg bg-teal-100 flex items-center justify-center text-teal-50"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6h-6z"
                fill="currentColor"
              />
            </svg>
          </div>
          <div>
            <p class="text-xs text-neutral-40">Transactions</p>
            <p class="text-sm font-semibold text-neutral-10">
              {{ userRemittance.transaction_count }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer button -->
    <section class="mt-6">
      <Button
        variant="outline"
        class="w-full py-5 text-sm font-medium rounded-lg border-primary text-primary hover:bg-primary-90"
        @click="goToProfile"
      >
        Voir le profil complet
        <ArrowRight class="w-4 h-4 ml-2" />
      </Button>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight } from 'lucide-vue-next'
import { Button } from '@/shared/components/ui/button'
import type { UserRemittanceResponse } from '@/features/usersManagement/services/user-type'
import { usersManagementAppRoutes } from '@/features/usersManagement/routes/users-management-app.routes'

const { userRemittance } = defineProps<{
  userRemittance: UserRemittanceResponse
}>()

const router = useRouter()

const initials = computed(() => {
  const f = userRemittance.firstname?.charAt(0)?.toUpperCase() ?? ''
  const l = userRemittance.lastname?.charAt(0)?.toUpperCase() ?? ''
  return `${f}${l}` || '?'
})

const fullName = computed(() => {
  return `${userRemittance.firstname ?? ''} ${userRemittance.lastname ?? ''}`.trim() || 'N/A'
})

const verificationBadge = computed(() => {
  switch (userRemittance.verification_status) {
    case 'verified':
      return { label: 'Vérifié', bg: 'bg-success-light-3', text: 'text-success-dark', icon: '✓' }
    case 'in_progress':
      return { label: 'En cours', bg: 'bg-warning-light-1', text: 'text-warning-dark', icon: '◔' }
    case 'refused':
      return { label: 'Rejeté', bg: 'bg-error-light-3', text: 'text-error-dark', icon: '✕' }
    default:
      return { label: 'Non vérifié', bg: 'bg-neutral-80', text: 'text-neutral-40', icon: '' }
  }
})

const statusBadge = computed(() => {
  if (userRemittance.active) {
    return { label: 'Actif', bg: 'bg-success-light-3', text: 'text-success-dark' }
  }
  return { label: 'Suspendu', bg: 'bg-error-light-3', text: 'text-error-dark' }
})

const kycBadge = computed(() => {
  switch (userRemittance.kyc_status) {
    case 'verified':
      return { label: 'Vérifié', bg: 'bg-success-light-3', text: 'text-success-dark', icon: '✓' }
    case 'in_progress':
      return { label: 'En cours', bg: 'bg-warning-light-1', text: 'text-warning-dark', icon: '◔' }
    case 'pending':
    default:
      return { label: 'En attente', bg: 'bg-neutral-80', text: 'text-neutral-40', icon: '○' }
  }
})

const formatVolume = (amount: number) => {
  return new Intl.NumberFormat('fr-FR').format(amount) + ' EUR'
}

const formatDisplayDate = (dateStr?: string) => {
  if (!dateStr) return 'N/A'
  const date = new Date(dateStr)
  return date.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

const goToProfile = () => {
  router.push({
    name: usersManagementAppRoutes.USERS_MANAGEMENT_USER.name,
    params: { id: userRemittance.id },
  })
}
</script>
