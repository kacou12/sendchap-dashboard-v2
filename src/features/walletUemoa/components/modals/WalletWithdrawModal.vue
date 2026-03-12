<template>
  <CommonModal v-model:open="open">
    <template #trigger>
      <button
        class="flex-1 flex items-center justify-center gap-1.5 h-8 rounded-lg border border-purple-500 text-purple-600 text-xs font-medium hover:bg-purple-50 transition-colors"
      >
        <Minus class="w-3.5 h-3.5" />
        Retirer
      </button>
    </template>

    <template #title>
      <div class="flex items-center gap-2 text-purple-600">
        <Minus class="w-4 h-4" />
        Retirer des fonds
      </div>
    </template>

    <template #content>
      <div class="space-y-4 pt-1">
        <!-- Country info -->
        <div class="flex items-center gap-2 text-sm text-muted-foreground">
          <img
            :src="getFlagUrl(country.country_code)"
            :alt="country.country_name"
            class="w-5 h-3.5 object-cover"
          />
          <span>{{ country.country_name }} — Solde actuel: {{ formatM(country.balance) }}</span>
        </div>

        <!-- Amount input -->
        <div class="space-y-1.5">
          <label class="text-sm font-medium">Montant (XOF)</label>
          <input
            v-model.number="amount"
            type="number"
            min="0"
            :max="country.balance"
            placeholder="0"
            class="w-full h-9 rounded-md border border-input bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20"
          />
          <p v-if="amount > country.balance" class="text-xs text-red-500">
            Solde insuffisant
          </p>
        </div>

        <!-- Preview -->
        <div class="rounded-lg bg-gray-50 px-4 py-3 space-y-0.5">
          <p class="text-xs text-muted-foreground">Nouveau solde après opération</p>
          <p class="text-base font-bold text-foreground">
            {{ formatM(Math.max(0, country.balance - (amount || 0))) }}
          </p>
        </div>
      </div>
    </template>

    <template #footer>
      <div class="flex gap-2 pb-4 w-full">
        <Button class="flex-1 text-sm rounded-lg" variant="outline" @click="open = false">
          Annuler
        </Button>
        <Button
          class="flex-1 text-sm rounded-lg bg-purple-600 hover:bg-purple-700 text-white"
          :disabled="!amount || amount <= 0 || amount > country.balance"
          @click="handleWithdraw"
        >
          Retirer
        </Button>
      </div>
    </template>
  </CommonModal>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Minus } from 'lucide-vue-next'
import { Button } from '@/shared/components/ui/button'
import CommonModal from '@/shared/components/common/commonModal.vue'
import { getFlagUrl } from '../../services/wallet-uemoa-constants'
import type { WalletCountry } from '../../services/wallet-uemoa-type'

const props = defineProps<{ country: WalletCountry }>()
const emit = defineEmits<{ done: [amount: number] }>()

const open = ref(false)
const amount = ref<number>(0)

function formatM(value: number): string {
  if (value >= 1_000_000_000) return `${(value / 1_000_000_000).toFixed(2)} Mrd XOF`
  if (value >= 1_000_000) return `${Math.round(value / 1_000_000)} M XOF`
  return new Intl.NumberFormat('fr-FR').format(value) + ' XOF'
}

function handleWithdraw() {
  if (!amount.value || amount.value <= 0 || amount.value > props.country.balance) return
  emit('done', amount.value)
  amount.value = 0
  open.value = false
}
</script>
