<template>
  <CommonModal v-model:open="open">
    <template #trigger>
      <slot name="trigger" />
    </template>

    <template #title>
      <div class="flex items-center gap-2">Détails du coffre</div>
    </template>

    <template #content>
      <div class="space-y-4 font-worksans pt-1">
        <p class="text-sm text-muted-foreground">{{ client.coffre_id }}</p>

        <!-- Client info -->
        <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
          <img
            :src="client.user.country.flag"
            :alt="client.user.country.name"
            class="w-6 h-5 rounded-sm object-cover"
          />
          <div>
            <p class="font-semibold text-sm">{{ client.user.firstname }} {{ client.user.lastname }}</p>
            <p class="text-xs text-muted-foreground">{{ client.user.phone }}</p>
          </div>
        </div>

        <!-- Info grid -->
        <div class="grid grid-cols-2 gap-3">
          <div class="bg-gray-50 rounded-lg p-3">
            <p class="text-xs text-muted-foreground">Montant bloqué</p>
            <p class="font-semibold text-sm mt-0.5">{{ formatAmount(client.total_amount) }}</p>
          </div>
          <div class="bg-gray-50 rounded-lg p-3">
            <p class="text-xs text-muted-foreground">Type de coffre</p>
            <p class="font-semibold text-sm mt-0.5">{{ client.type.name }}</p>
          </div>
          <div class="bg-gray-50 rounded-lg p-3">
            <p class="text-xs text-muted-foreground">Date début</p>
            <p class="font-semibold text-sm mt-0.5">{{ formatDate(client.start_date) }}</p>
          </div>
          <div class="bg-gray-50 rounded-lg p-3">
            <p class="text-xs text-muted-foreground">Date fin</p>
            <p class="font-semibold text-sm mt-0.5">{{ formatDate(client.end_date) }}</p>
          </div>
        </div>

        <!-- Interests block -->
        <div class="bg-emerald-50 border border-emerald-100 rounded-lg p-3">
          <div class="flex justify-between items-center mb-2">
            <p class="text-sm text-emerald-700 font-medium">Intérêts cumulés</p>
            <p class="text-base font-bold text-emerald-700">+{{ formatAmount(client.interests_earned) }}</p>
          </div>
          <div class="h-1.5 w-full bg-emerald-100 rounded-full overflow-hidden">
            <div
              class="h-full bg-emerald-500 rounded-full"
              :style="{ width: `${Math.min(client.progress, 100)}%` }"
            />
          </div>
          <p class="text-xs text-emerald-600 mt-1.5">{{ client.days_remaining }} jours restants</p>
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
import { ref } from 'vue'
import { Button } from '@/shared/components/ui/button'
import CommonModal from '@/shared/components/common/commonModal.vue'
import type { SavingsAccountClient } from '../../services/savings-account-type'

defineProps<{ client: SavingsAccountClient }>()

const open = ref(false)

const formatAmount = (v: number) => new Intl.NumberFormat('fr-FR').format(v) + ' XOF'
const formatDate = (d: string) =>
  new Date(d).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' })
</script>
