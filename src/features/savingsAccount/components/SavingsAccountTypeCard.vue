<template>
  <div class="border rounded-xl p-4 space-y-3 bg-white">
    <!-- Header -->
    <div class="flex justify-between items-start">
      <div>
        <h3 class="font-bold text-base">{{ type.name }}</h3>
        <p class="text-xs text-muted-foreground mt-0.5">{{ type.description }}</p>
      </div>
      <span class="px-2 py-0.5 rounded bg-primary/10 text-primary text-xs font-semibold border border-primary/20">
        {{ type.annual_rate }}%
      </span>
    </div>

    <!-- Stats grid -->
    <div class="grid grid-cols-2 gap-2">
      <div class="bg-gray-50 rounded-lg p-2.5">
        <div class="flex items-center gap-1.5 text-xs text-muted-foreground mb-0.5">
          <Clock :size="12" />
          Durée
        </div>
        <p class="font-semibold text-sm">{{ type.duration }} jours</p>
      </div>
      <div class="bg-gray-50 rounded-lg p-2.5">
        <div class="flex items-center gap-1.5 text-xs text-muted-foreground mb-0.5">
          <Coins :size="12" />
          Minimum
        </div>
        <p class="font-semibold text-sm">{{ formatAmount(type.min_amount) }}</p>
      </div>
    </div>

    <!-- Daily rate block -->
    <div class="bg-emerald-50 border border-emerald-100 rounded-lg p-2.5">
      <div class="flex justify-between items-center">
        <p class="text-xs text-emerald-700">Taux journalier</p>
        <p class="font-bold text-sm text-emerald-700">{{ dailyRate }}% / jour</p>
      </div>
      <div class="flex justify-between items-center mt-1">
        <p class="text-xs text-muted-foreground">Gain/jour (montant min.)</p>
        <p class="text-xs font-semibold text-emerald-600">+{{ dailyGainMin }} XOF</p>
      </div>
    </div>

    <!-- Actions row -->
    <div class="flex items-center gap-2">
      <EditTypeModal :type="type">
        <template #trigger>
          <Button variant="outline" class="flex-1 text-xs h-8 gap-1.5">
            <Pencil :size="12" />
            Modifier
          </Button>
        </template>
      </EditTypeModal>
      <Switch v-model:checked="localActive" @update:checked="emit('toggle', type.id, $event)" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { Clock, Coins, Pencil } from 'lucide-vue-next'
import { Button } from '@/shared/components/ui/button'
import Switch from '@/shared/components/ui/switch/Switch.vue'
import EditTypeModal from './modals/EditTypeModal.vue'
import type { SavingsAccountType } from '../services/savings-account-type'

const props = defineProps<{ type: SavingsAccountType }>()
const emit = defineEmits<{
  toggle: [typeId: string, active: boolean]
}>()

const localActive = ref(props.type.active)
watch(() => props.type.active, (v) => { localActive.value = v })

const formatAmount = (v: number) => new Intl.NumberFormat('fr-FR').format(v)

const dailyRate = computed(() => ((props.type.annual_rate / 365) * 100).toFixed(4))

const dailyGainMin = computed(() =>
  new Intl.NumberFormat('fr-FR').format(
    Math.round((props.type.min_amount * props.type.annual_rate) / 365 / 100),
  ),
)
</script>
