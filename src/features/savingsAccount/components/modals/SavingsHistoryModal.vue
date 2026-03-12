<template>
  <CommonModal v-model:open="open">
    <template #trigger>
      <slot name="trigger" />
    </template>

    <template #title>
      <div class="flex items-center gap-2">Historique du coffre</div>
    </template>

    <template #content>
      <div class="space-y-4 font-worksans pt-1">
        <!-- Header info -->
        <div class="flex justify-between items-start">
          <div class="flex items-center gap-2">
            <img
              :src="client.user.country.flag"
              :alt="client.user.country.name"
              class="w-6 h-5 rounded-sm object-cover"
            />
            <div>
              <p class="font-semibold text-sm">{{ client.user.firstname }} {{ client.user.lastname }}</p>
              <p class="text-xs text-muted-foreground">Coffre {{ client.coffre_id }}</p>
            </div>
          </div>
          <div class="text-right">
            <p class="text-xs text-muted-foreground">Solde actuel</p>
            <p class="font-bold text-base">{{ formatAmount(client.total_amount) }}</p>
          </div>
        </div>

        <!-- Summary row -->
        <div class="grid grid-cols-4 gap-2 text-center border-b pb-3">
          <div>
            <p class="text-xs text-muted-foreground">Dépôt initial</p>
            <p class="font-semibold text-sm">{{ formatAmount(client.initial_amount) }}</p>
          </div>
          <div>
            <p class="text-xs text-muted-foreground">Compléments</p>
            <p class="font-semibold text-sm text-primary">+{{ formatAmount(client.complements) }}</p>
          </div>
          <div>
            <p class="text-xs text-muted-foreground">Intérêts cumulés</p>
            <p class="font-semibold text-sm text-emerald-600">+{{ formatAmount(client.interests_earned) }}</p>
          </div>
          <div>
            <p class="text-xs text-muted-foreground">Taux / Jours écoulés</p>
            <p class="font-semibold text-sm">{{ client.type.annual_rate }}% / {{ client.days_elapsed }}j</p>
          </div>
        </div>

        <!-- Formula hint -->
        <div class="bg-orange-50 border border-orange-100 rounded-lg p-2.5 text-xs text-orange-800">
          <span class="font-medium">Calcul des intérêts:</span> Taux annuel {{ client.type.annual_rate }}% /
          365 jours = {{ dailyRate }}% par jour.<br />
          Intérêt journalier actuel: <span class="font-semibold">{{ dailyInterest }}</span>
        </div>

        <!-- Transactions list -->
        <div>
          <div class="grid grid-cols-4 text-xs text-muted-foreground pb-1 border-b mb-2 px-1">
            <span>Date</span>
            <span>Type</span>
            <span class="col-span-1">Description</span>
            <span class="text-right">Montant</span>
          </div>
          <div class="space-y-1 max-h-50 overflow-y-auto">
            <div
              v-for="tx in client.transactions"
              :key="tx.id"
              class="grid grid-cols-4 items-center text-sm py-1.5 px-1 rounded hover:bg-gray-50"
            >
              <span class="text-xs text-muted-foreground">{{ formatDate(tx.date) }}</span>
              <span>
                <span
                  class="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium"
                  :class="txBadgeClass(tx.type)"
                >{{ txLabel(tx.type) }}</span>
              </span>
              <span class="text-xs truncate">{{ tx.description }}</span>
              <span
                class="text-right text-xs font-medium"
                :class="tx.type === 'interets' || tx.type === 'depot' || tx.type === 'creation' ? 'text-primary' : 'text-foreground'"
              >
                +{{ formatAmount(tx.amount) }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </template>

    <template #footer>
      <div class="pb-4 w-full">
        <Button variant="outline" class="w-full text-sm rounded-lg" @click="open = false">Fermer</Button>
      </div>
    </template>
  </CommonModal>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Button } from '@/shared/components/ui/button'
import CommonModal from '@/shared/components/common/commonModal.vue'
import type { SavingsAccountClient, SavingsTransaction } from '../../services/savings-account-type'

const props = defineProps<{ client: SavingsAccountClient }>()

const open = ref(false)

const formatAmount = (v: number) => new Intl.NumberFormat('fr-FR').format(v) + ' XOF'
const formatDate = (d: string) =>
  new Date(d).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' })

const dailyRate = computed(() =>
  ((props.client.type.annual_rate / 365) * 100).toFixed(4),
)
const dailyInterest = computed(() =>
  formatAmount(Math.round((props.client.total_amount * props.client.type.annual_rate) / 365 / 100)),
)

const txLabel = (type: SavingsTransaction['type']) => {
  const map = { creation: 'Création', depot: 'Dépôt', interets: 'Intérêts', cloture: 'Clôture' }
  return map[type]
}

const txBadgeClass = (type: SavingsTransaction['type']) => {
  const map = {
    creation: 'bg-purple-100 text-purple-700',
    depot: 'bg-blue-100 text-blue-700',
    interets: 'bg-emerald-100 text-emerald-700',
    cloture: 'bg-gray-100 text-gray-700',
  }
  return map[type]
}
</script>
