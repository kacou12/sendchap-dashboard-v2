<template>
  <div class="cardContainer">
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-lg font-semibold">Routage des opérateurs — {{ countryName }}</h2>
      <div>
        <customButton @action="$emit('save')">
          <Save class="w-4 h-4 mr-2" />
          <span>Enregistrer</span>
        </customButton>
      </div>
    </div>

    <div class="overflow-x-auto">
      <table class="w-full">
        <thead class="border-b">
          <tr>
            <th class="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Opérateur</th>
            <th class="text-center py-3 px-4 text-sm font-medium text-muted-foreground">
              <div class="flex items-center justify-center space-x-1">
                <div class="w-2 h-2 rounded-full bg-emerald-500"></div>
                <span>Collecte</span>
              </div>
            </th>
            <th class="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
              Agrégateur Collecte
            </th>
            <th class="text-center py-3 px-4 text-sm font-medium text-muted-foreground">
              <div class="flex items-center justify-center space-x-1">
                <div class="w-2 h-2 rounded-full bg-blue-500"></div>
                <span>Transfert</span>
              </div>
            </th>
            <th class="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
              Agrégateur Transfert
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="operator in operators"
            :key="operator.id"
            class="border-b last:border-b-0 hover:bg-muted/50 transition-colors"
          >
            <td class="py-4 px-4">
              <div class="flex items-center space-x-3">
                <div
                  class="w-10 h-10 rounded-lg flex items-center justify-center"
                  :style="{ backgroundColor: operator.color }"
                >
                  <img
                    v-if="operator.logo"
                    :src="operator.logo"
                    :alt="operator.name"
                    class="w-6 h-6"
                  />
                </div>
                <span class="font-medium">{{ operator.name }}</span>
              </div>
            </td>

            <td class="py-4 px-4">
              <div class="flex justify-center">
                <commonSwitch
                  v-model="operator.collecteActive"
                  :disabled="!operator.collecteAvailable"
                />
              </div>
            </td>

            <td class="py-4 px-4">
              <commonSelect
                v-model="operator.collecteAggregator"
                title="Sélectionner"
                :elements="aggregatorOptions"
                defaultWidth="w-full"
                borderColor="border-neutral-60"
                :disabled="!operator.collecteActive"
              >
                <template #icon>
                  <span
                    v-if="operator.collecteAggregator"
                    class="w-2 h-2 rounded-full"
                    :style="{ backgroundColor: getAggregatorColor(operator.collecteAggregator) }"
                  ></span>
                </template>
              </commonSelect>
            </td>

            <td class="py-4 px-4">
              <div class="flex justify-center">
                <commonSwitch
                  v-model="operator.transfertActive"
                  :disabled="!operator.transfertAvailable"
                />
              </div>
            </td>

            <td class="py-4 px-4">
              <commonSelect
                v-model="operator.transfertAggregator"
                title="Sélectionner"
                :elements="aggregatorOptions"
                defaultWidth="w-full"
                borderColor="border-neutral-60"
                :disabled="!operator.transfertActive"
              >
                <template #icon>
                  <div
                    v-if="operator.transfertAggregator"
                    class="w-2 h-2 rounded-full"
                    :style="{ backgroundColor: getAggregatorColor(operator.transfertAggregator) }"
                  ></div>
                </template>
              </commonSelect>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Save } from 'lucide-vue-next'
import commonSelect from '@/shared/components/common/commonSelect.vue'
import commonSwitch from '@/shared/components/common/commonSwitch.vue'
import customButton from '@/shared/components/buttons/customButton.vue'
import type { OperatorConfig } from '../../types'

defineProps({
  countryName: {
    type: String,
    default: 'Sénégal',
  },
})

defineEmits<{
  save: []
}>()

const operators = defineModel<OperatorConfig[]>({ default: () => [] })

const aggregatorOptions = [
  { name: 'CinetPay', value: 'cinetpay' },
  { name: 'Hub2', value: 'hub2' },
  { name: 'PaySwitch', value: 'payswitch' },
]

const aggregatorColors: Record<string, string> = {
  cinetpay: '#FF6900',
  hub2: '#9333EA',
  payswitch: '#3B82F6',
}

function getAggregatorColor(aggregator: string): string {
  return aggregatorColors[aggregator] ?? '#6B7280'
}
</script>
