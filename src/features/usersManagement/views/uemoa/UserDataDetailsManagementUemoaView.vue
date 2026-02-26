<template>
  <!-- h-[calc(100vh-500px)] -->
  <div class="h-[calc(100vh-120px)] flex flex-col">
    <!-- Top header -->
    <section class="flex items-center justify-between mb-6">
      <div class="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          class="rounded-full border border-neutral-80"
          @click="$router.back()"
        >
          <ArrowLeft class="w-4 h-4" />
        </Button>
        <div>
          <h1 class="text-xl font-semibold text-neutral-10">Profil Utilisateur</h1>
          <p class="text-sm text-neutral-40">{{ user?.sendchap_id ?? 'N/A' }}</p>
        </div>
      </div>
      <div class="flex items-center gap-3">
        <UpdateUserManagementModal :user-verfication="user!" />
        <!-- <ConfirmModal
          confirm-text="Voulez-vous vraiment effectuer cette action ?"
          :confirm-handler="() => toggleBlockUser()"
        >
          <Button variant="destructive" class="flex items-center gap-2">
            <Ban class="w-4 h-4" />
            {{ user?.active ? 'Suspendre' : 'Réactiver' }}
          </Button>
        </ConfirmModal> -->
        <GroundForSuspensionModal :user-verfication="user!"></GroundForSuspensionModal>
      </div>
    </section>

    <!-- Main layout: left panel + right panel -->
    <main class="flex gap-5 items-stretch flex-1">
      <!-- Left: user info card -->
      <aside class="w-[30%] shrink-0 cardContainer flex flex-col gap-4">
        <!-- Avatar + name + phone + badges -->
        <div class="flex flex-col items-center gap-2 pt-2">
          <div
            class="w-16 h-16 rounded-full bg-primary-90 flex items-center justify-center text-primary-40"
          >
            <UserRound class="w-8 h-8" />
          </div>
          <div class="text-center">
            <p class="text-base font-semibold text-neutral-10">{{ fullName }}</p>
            <p class="text-sm text-neutral-40 mt-0.5">{{ user?.phone ?? 'N/A' }}</p>
          </div>
          <!-- Badges -->
          <div class="flex items-center gap-2 mt-1">
            <span
              v-if="user"
              :class="[
                'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium',
                user.active ? 'badgeGreen' : 'badgeRed',
              ]"
            >
              <CheckCircle class="w-3 h-3" />
              {{ user.active ? 'Actif' : 'Inactif' }}
            </span>
            <span
              v-if="user?.kyc_status === 'verified'"
              class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium badgeGreen"
            >
              <CheckCircle class="w-3 h-3" />
              KYC Verifie
            </span>
          </div>
        </div>

        <!-- Separator -->
        <hr class="border-neutral-80" />

        <!-- Info rows -->
        <div class="flex flex-col gap-4">
          <div class="flex items-center gap-3">
            <div
              class="w-9 h-9 rounded-full bg-neutral-90 flex items-center justify-center shrink-0"
            >
              <Phone class="w-4 h-4 text-neutral-40" />
            </div>
            <div>
              <p class="text-xs text-neutral-40">Telephone</p>
              <p class="text-sm font-medium text-neutral-10">{{ user?.phone ?? 'N/A' }}</p>
            </div>
          </div>

          <div class="flex items-center gap-3">
            <div
              class="w-9 h-9 rounded-full bg-neutral-90 flex items-center justify-center shrink-0"
            >
              <MapPin class="w-4 h-4 text-neutral-40" />
            </div>
            <div>
              <p class="text-xs text-neutral-40">Pays</p>
              <div class="flex items-center gap-1.5 mt-0.5">
                <img
                  v-if="user?.country?.iso_code"
                  :src="`https://flagcdn.com/16x12/${user.country.iso_code.toLowerCase()}.png`"
                  :alt="user.country.name"
                  class="w-4 h-3 object-cover rounded-sm"
                />
                <p class="text-sm font-medium text-neutral-10">
                  {{ user?.country?.name ?? 'N/A' }}
                </p>
              </div>
            </div>
          </div>

          <div class="flex items-center gap-3">
            <div
              class="w-9 h-9 rounded-full bg-neutral-90 flex items-center justify-center shrink-0"
            >
              <CreditCard class="w-4 h-4 text-neutral-40" />
            </div>
            <div>
              <p class="text-xs text-neutral-40">Reseau</p>
              <p class="text-sm font-medium text-neutral-10">N/A</p>
            </div>
          </div>

          <div class="flex items-center gap-3">
            <div
              class="w-9 h-9 rounded-full bg-neutral-90 flex items-center justify-center shrink-0"
            >
              <CalendarDays class="w-4 h-4 text-neutral-40" />
            </div>
            <div>
              <p class="text-xs text-neutral-40">Inscrit le</p>
              <p class="text-sm font-medium text-neutral-10">
                {{ formatDisplayDate(user?.created_at) }}
              </p>
            </div>
          </div>

          <div class="flex items-center gap-3">
            <div
              class="w-9 h-9 rounded-full bg-neutral-90 flex items-center justify-center shrink-0"
            >
              <Clock class="w-4 h-4 text-neutral-40" />
            </div>
            <div>
              <p class="text-xs text-neutral-40">Derniere activite</p>
              <p class="text-sm font-medium text-neutral-10">
                {{ formatDisplayDateTime(user?.last_login) }}
              </p>
            </div>
          </div>
        </div>
      </aside>

      <!-- Right: stats + tabs -->
      <section class="flex-1 flex flex-col gap-4">
        <!-- Stats cards -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <UemoaStatsCard
            icon-bg-color="bg-primary-50/10"
            :value="formatVolume(user?.withdrawn_amount ?? 0)"
            title="Solde"
          >
            <template #icon>
              <Wallet class="w-5 h-5 text-primary-60" />
            </template>
          </UemoaStatsCard>
          <UemoaStatsCard
            icon-bg-color="bg-emerald-500/10"
            :value="formatVolume(user?.total_volume ?? 0)"
            title="Volume total"
          >
            <template #icon>
              <TrendingUp class="w-5 h-5 text-emerald-600" />
            </template>
          </UemoaStatsCard>
          <UemoaStatsCard
            icon-bg-color="bg-blue-500/10"
            :value="String(user?.transaction_count ?? 0)"
            title="Transactions"
          >
            <template #icon>
              <ArrowUpRight class="w-5 h-5 text-blue-600" />
            </template>
          </UemoaStatsCard>
          <UemoaStatsCard
            icon-bg-color="bg-purple-500/10"
            icon-color="text-purple-500"
            :value="kycLevel"
            title="Niveau KYC"
          >
            <template #icon>
              <Shield class="w-5 h-5 text-purple-600" />
            </template>
          </UemoaStatsCard>
        </div>

        <!-- Tabs + content -->
        <CommonTabs
          mode="full-color"
          :full-width="false"
          v-model:activeTab="selectedInfoTab"
          :tabs="tabs"
        >
          <template #transactions></template>

          <template #documents>
            <UserUemoaKycDocumentsTab :user="user!" />
          </template>

          <!-- <template #activite></template> -->
        </CommonTabs>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { Button } from '@/shared/components/ui/button'
import UemoaStatsCard from '@/shared/components/common/v2/uemoa/stats/uemoaStatsCard.vue'
import {
  ArrowLeft,
  ArrowUpRight,
  Ban,
  CalendarDays,
  CheckCircle,
  Clock,
  CreditCard,
  FileText,
  MapPin,
  Phone,
  Shield,
  ShieldCheck,
  TrendingUp,
  UserRound,
  Wallet,
} from 'lucide-vue-next'
import { computed, onBeforeMount, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useToast } from 'vue-toastification'
import { useUpdateUserMutation } from '../../composables/useUserQueries'
import { userUemoaMockResponse } from '../../mocks/user-uemoa.mock.response'
import type { UserUemoaResponse } from '../../services/uemoa/user-uemoa-type'
import CommonTabs from '@/shared/components/common/commonTabs.vue'
import type { Tab } from '@/core/interfaces/global.interface'
import ConfirmModal from '@/shared/components/modals/confirmModal.vue'
import UpdateUserManagementModal from '../../components/updateUserManagementModal.vue'
import UserUemoaKycDocumentsTab from '../../components/table/uemoa/userUemoaKycDocumentsTab.vue'
import GroundForSuspensionModal from '../../components/modals/groundForSuspensionModal.vue'

const route = useRoute()
const toast = useToast()

const userId = computed(() => route.params.id as string)
const user = ref<UserUemoaResponse>()

const tabs = ref<Tab[]>([
  { id: 'transactions', label: 'Transactions' },
  { id: 'documents', label: 'Documents KYC' },
  // { id: 'activite', label: 'Activite' },
])
const selectedInfoTab = ref<string>(tabs.value[0]!.id)

onBeforeMount(() => {
  // TODO: Replace with real API call when available
  const found = userUemoaMockResponse.items.find((u) => u.id === userId.value)
  if (found) {
    user.value = found
  }
})

const { mutateAsync: updateUser } = useUpdateUserMutation(userId.value)

const fullName = computed(() => {
  return `${user.value?.firstname ?? ''} ${user.value?.lastname ?? ''}`.trim() || 'N/A'
})

const kycLevel = computed(() => {
  switch (user.value?.kyc_status) {
    case 'verified':
      return 'Niveau 2'
    case 'in_progress':
      return 'Niveau 1'
    default:
      return 'Niveau 0'
  }
})

const formatVolume = (amount: number) => {
  return (
    new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(
      amount,
    ) + ' XOF'
  )
}

const formatDisplayDate = (dateStr?: string) => {
  if (!dateStr) return 'N/A'
  return new Date(dateStr).toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

const formatDisplayDateTime = (dateStr?: string) => {
  if (!dateStr) return 'N/A'
  const date = new Date(dateStr)
  const d = date.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' })
  const t = date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
  return `${d} ${t}`
}

const toggleBlockUser = async () => {
  if (!user.value) return
  const newActive = !user.value.active
  await updateUser({ active: newActive })
  user.value.active = newActive
  toast.success(
    newActive ? "L'utilisateur a bien été réactivé" : "L'utilisateur a bien été suspendu",
  )
}
</script>
