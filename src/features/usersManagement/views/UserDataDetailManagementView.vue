<template>
  <div class="font-worksans">
    <!-- Back button -->
    <section class="mb-6">
      <Button
        variant="ghost"
        class="flex items-center gap-2 text-sm text-neutral-40 hover:text-neutral-10 transition-colors"
        @click="$router.back()"
      >
        <ArrowLeft class="w-4 h-4" />
        Retour
      </Button>
    </section>

    <!-- Profile header -->
    <section
      class="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4 cardContainer"
    >
      <div class="flex items-center gap-4">
        <!-- Avatar -->
        <div
          class="w-16 h-16 rounded-full bg-primary-40 flex items-center justify-center text-white text-xl font-semibold shrink-0"
        >
          {{ initials }}
        </div>

        <!-- Name + email + badges -->
        <div class="flex flex-col gap-1">
          <div class="flex items-center gap-3">
            <h1 class="text-xl font-bold text-neutral-10">{{ fullName }}</h1>
            <span
              v-if="user"
              :class="[
                'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium',
                verificationBadge.bg,
                verificationBadge.text,
              ]"
            >
              <span v-if="verificationBadge.icon">{{ verificationBadge.icon }}</span>
              {{ verificationBadge.label }}
            </span>
          </div>
          <p class="text-sm text-neutral-40">{{ user?.email ?? 'N/A' }}</p>
          <div v-if="user?.country" class="flex items-center gap-2 mt-0.5">
            <img
              v-if="user.country.iso_code"
              :src="`https://flagcdn.com/16x12/${user.country.iso_code.toLowerCase()}.png`"
              :alt="user.country.name"
              class="w-5 h-3.5 object-cover rounded-sm"
            />
            <span class="text-sm text-neutral-30">{{ user.country.name }}</span>
          </div>
        </div>
      </div>

      <!-- Action buttons -->
      <div class="flex items-center gap-3">
        <ConfirmModal
          confirm-text="Voulez-vous vraiment effectuer cette action ?"
          :confirm-handler="() => toggleBlockUser()"
        >
          <Button
            variant="outline"
            class="text-sm font-medium rounded-lg border-error-500 text-error-500 hover:bg-error-light-3"
          >
            {{ user?.active ? 'Bloquer le compte' : 'Débloquer le compte' }}
          </Button>
        </ConfirmModal>

        <!-- <Button class="text-sm font-medium rounded-lg bg-primary text-white hover:bg-primary-30">
          Modifier
        </Button> -->
        <UpdateUserManagementModal :user-verfication="user!" />
      </div>
    </section>

    <!-- Stats cards -->
    <section class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
      <EuropeStatsCard
        icon="💰"
        icon-bg-color="bg-primary-90"
        icon-color="text-primary-40"
        :value="formatVolume(user?.total_volume ?? 0)"
        title="Volume Total"
        :variation="0"
      >
        <template #icon></template>
      </EuropeStatsCard>
      <EuropeStatsCard
        icon="📊"
        icon-bg-color="bg-teal-90"
        icon-color="text-teal-50"
        :value="String(user?.transaction_count ?? 0)"
        title="Transactions"
        :variation="0"
      >
        <template #icon></template>
      </EuropeStatsCard>
      <EuropeStatsCard
        icon="📈"
        icon-bg-color="bg-amber-90"
        icon-color="text-amber-50"
        :value="formatVolume(averageVolume)"
        title="Volume Moyen"
        :variation="0"
      >
        <template #icon></template>
      </EuropeStatsCard>
      <EuropeStatsCard
        icon="🕐"
        icon-bg-color="bg-indigo-90"
        icon-color="text-indigo-50"
        :value="formatDisplayDate(user?.last_login)"
        title="Dernière activité"
      >
        <template #icon></template>
      </EuropeStatsCard>
    </section>

    <section>
      <CommonTabs :full-width="false" v-model:activeTab="selectedInfoTab" :tabs="tabs">
        <template #transactions>
          <UserEuropeTransactionsDataTab></UserEuropeTransactionsDataTab>
        </template>
        <template #documents>
          <UserEuropeDocumentsDataTab></UserEuropeDocumentsDataTab>
        </template>
        <template #info>
          <UserEuropeInformationsDataTab></UserEuropeInformationsDataTab>
        </template>
      </CommonTabs>
    </section>
  </div>
</template>

<script setup lang="ts">
import { Button } from '@/shared/components/ui/button'
import EuropeStatsCard from '@/shared/components/common/v2/europe/stats/europeStatsCard.vue'
import { ArrowLeft } from 'lucide-vue-next'
import { computed, onBeforeMount, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useToast } from 'vue-toastification'
import { useUpdateUserMutation } from '../composables/useUserQueries'
import { userRemittanceMockResponse } from '../mocks/user-remittance.mock.response'
import type { UserRemittanceResponse } from '../services/user-type'
import CommonTabs from '@/shared/components/common/commonTabs.vue'
import UserEuropeTransactionsDataTab from '../components/userEuropeTab/userEuropeTransactionsDataTab.vue'
import UserEuropeDocumentsDataTab from '../components/userEuropeTab/userEuropeDocumentsDataTab.vue'
import UserEuropeInformationsDataTab from '../components/userEuropeTab/userEuropeInformationsDataTab.vue'
import type { Tab } from '@/core/interfaces/global.interface'
import ConfirmModal from '@/shared/components/modals/confirmModal.vue'
import UpdateUserManagementModal from '../components/updateUserManagementModal.vue'

const route = useRoute()
const toast = useToast()

const userId = computed(() => route.params.id as string)
const user = ref<UserRemittanceResponse>()

const tabs = ref<Tab[]>([
  { id: 'transactions', label: 'Transactions' },
  { id: 'documents', label: 'Documents KYC' },
  { id: 'info', label: 'Informations' },
])
const selectedInfoTab = ref<string>(tabs.value[0]!.id)

onBeforeMount(() => {
  // TODO: Replace with real API call when available
  const found = userRemittanceMockResponse.items.find((u) => u.id === userId.value)
  if (found) {
    user.value = found
  }
})

const { mutateAsync: updateUser } = useUpdateUserMutation(userId.value)

const initials = computed(() => {
  const f = user.value?.firstname?.charAt(0)?.toUpperCase() ?? ''
  const l = user.value?.lastname?.charAt(0)?.toUpperCase() ?? ''
  return `${f}${l}` || '?'
})

const fullName = computed(() => {
  return `${user.value?.firstname ?? ''} ${user.value?.lastname ?? ''}`.trim() || 'N/A'
})

const verificationBadge = computed(() => {
  switch (user.value?.verification_status) {
    case 'verified':
      return { label: 'Vérifié', bg: 'bg-success-light-3', text: 'text-success-dark', icon: '✓' }
    case 'in_progress':
      return {
        label: 'En cours',
        bg: 'bg-warning-light-1',
        text: 'text-warning-dark',
        icon: '◔',
      }
    case 'refused':
      return { label: 'Rejeté', bg: 'bg-error-light-3', text: 'text-error-dark', icon: '✕' }
    default:
      return { label: 'Non vérifié', bg: 'bg-neutral-80', text: 'text-neutral-40', icon: '' }
  }
})

const averageVolume = computed(() => {
  if (!user.value?.transaction_count || user.value.transaction_count === 0) return 0
  return user.value.total_volume / user.value.transaction_count
})

const formatVolume = (amount: number) => {
  return (
    new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(
      amount,
    ) + ' EUR'
  )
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

const toggleBlockUser = async () => {
  if (!user.value) return
  const newActive = !user.value.active
  await updateUser({ active: newActive })
  user.value.active = newActive
  toast.success(newActive ? "L'utilisateur a bien été débloqué" : "L'utilisateur a bien été bloqué")
}
</script>
