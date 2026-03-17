<template>
  <CommonModal v-model:open="open">
    <template #trigger>
      <button
        class="p-1.5 rounded-md hover:bg-neutral-100 transition-colors text-neutral-500 hover:text-neutral-700"
        title="Modifier les frais"
      >
        <Pencil class="w-4 h-4" />
      </button>
    </template>

    <template #title>
      <div class="flex items-center gap-2">
        <Percent class="w-4 h-4 text-primary" />
        <span>Modifier les frais</span>
      </div>
    </template>

    <template #content>
      <div class="pb-4 space-y-4">
        <!-- Aggregator name -->
        <p class="text-sm text-muted-foreground font-medium">{{ aggregator.name }}</p>

        <!-- Country selector -->
        <section class="space-y-1.5">
          <label class="text-sm font-medium">
            Selectionner un pays <span class="text-red-500">*</span>
          </label>
          <CustomCountrySelect
            v-model="selectedCountryCode"
            title="Choisir un pays"
            default-width="w-full"
            :elements="countryElements"
          >
            <template #icon>
              <img
                v-if="selectedCountryCode"
                class="w-5 h-4 shrink-0"
                :src="`https://flagcdn.com/16x12/${selectedCountryCode.toLowerCase()}.png`"
                alt=""
              />
            </template>
          </CustomCountrySelect>
        </section>

        <!-- Operator selector -->
        <section class="space-y-1.5">
          <label class="text-sm font-medium">
            Selectionner un operateur <span class="text-red-500">*</span>
          </label>
          <CommonSelect
            v-model="selectedOperatorId"
            title="Choisir un operateur"
            default-width="w-full"
            :elements="operatorElements"
          >
            <template #icon>
              <span
                v-if="selectedOperator"
                class="w-3.5 h-3.5 rounded-full shrink-0"
                :style="{ backgroundColor: selectedOperator.color }"
              />
            </template>
          </CommonSelect>
          <p class="text-xs text-muted-foreground">
            Selectionnez l'operateur dont vous souhaitez modifier les frais via
            {{ aggregator.name }}
          </p>
        </section>

        <!-- Banner -->
        <section
          v-if="selectedOperator"
          class="px-4 py-3 rounded-lg bg-primary/5 border border-primary/20 text-sm text-primary"
        >
          Configuration des frais pour
          <span class="font-semibold">{{ selectedOperator.name }}</span> via
          <span class="font-semibold">{{ aggregator.name }}</span>
        </section>

        <!-- Frais de Collecte (Cash In) -->
        <section class="space-y-2">
          <div class="flex items-center gap-2">
            <span
              class="w-4 h-4 rounded-full border-2 border-emerald-500 flex items-center justify-center text-emerald-500 text-[9px] font-bold"
              >+</span
            >
            <p class="text-sm font-semibold">Frais de Collecte (Cash In)</p>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div class="space-y-1.5">
              <label class="text-xs text-muted-foreground">Pourcentage (%)</label>
              <input
                v-model.number="form.collect_percent"
                type="number"
                min="0"
                step="0.1"
                class="w-full h-10 px-3 rounded-lg border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
            <div class="space-y-1.5">
              <label class="text-xs text-muted-foreground">Fixe (XOF)</label>
              <input
                v-model.number="form.collect_fixed"
                type="number"
                min="0"
                class="w-full h-10 px-3 rounded-lg border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
          </div>
        </section>

        <!-- Frais de Transfert (Cash Out) -->
        <section class="space-y-2">
          <div class="flex items-center gap-2">
            <span
              class="w-4 h-4 rounded-full border-2 border-blue-500 flex items-center justify-center text-blue-500 text-[9px] font-bold"
              >+</span
            >
            <p class="text-sm font-semibold">Frais de Transfert (Cash Out)</p>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div class="space-y-1.5">
              <label class="text-xs text-muted-foreground">Pourcentage (%)</label>
              <input
                v-model.number="form.transfer_percent"
                type="number"
                min="0"
                step="0.1"
                class="w-full h-10 px-3 rounded-lg border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
            <div class="space-y-1.5">
              <label class="text-xs text-muted-foreground">Fixe (XOF)</label>
              <input
                v-model.number="form.transfer_fixed"
                type="number"
                min="0"
                class="w-full h-10 px-3 rounded-lg border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
          </div>
        </section>

        <!-- Simulation -->
        <section class="rounded-lg bg-secondary border border-neutral-200 px-4 py-3">
          <p class="text-sm font-semibold mb-2">Simulation (pour 10 000 XOF)</p>
          <div class="grid grid-cols-2 gap-2">
            <div>
              <p class="text-xs text-muted-foreground">Frais collecte:</p>
              <p class="text-base font-semibold text-emerald-600">
                {{ collectSimulation.toLocaleString('fr-FR') }} XOF
              </p>
            </div>
            <div>
              <p class="text-xs text-muted-foreground">Frais transfert:</p>
              <p class="text-base font-semibold text-blue-600">
                {{ transferSimulation.toLocaleString('fr-FR') }} XOF
              </p>
            </div>
          </div>
        </section>
      </div>
    </template>

    <template #footer>
      <div class="flex gap-2 py-5 w-full">
        <Button
          class="flex-1 text-sm rounded-lg font-medium"
          variant="outline"
          @click="open = false"
        >
          Annuler
        </Button>
        <Button
          class="flex-1 text-sm rounded-lg bg-primary font-normal"
          variant="default"
          :disabled="isPending || !selectedOperatorId"
          @click="submit"
        >
          <span v-if="isPending" class="flex items-center gap-2">
            <span
              class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"
            />
            Enregistrement...
          </span>
          <span v-else class="flex items-center gap-1.5">
            <Save class="w-4 h-4" />
            Enregistrer
          </span>
        </Button>
      </div>
    </template>
  </CommonModal>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { Pencil, Save, Percent } from 'lucide-vue-next'
import CommonModal from '@/shared/components/common/commonModal.vue'
import CommonSelect from '@/shared/components/common/commonSelect.vue'
import CustomCountrySelect from '@/shared/components/common/customCountrySelect.vue'
import { Button } from '@/shared/components/ui/button'
import { useUpdateAggregatorOperatorRateMutation } from '../../../composables/useAggregatorRatesQueries'
import type { AggregatorRate } from '../../../services/aggregator-rates-type'

const COUNTRY_NAMES: Record<string, string> = {
  SN: 'Sénégal',
  CI: "Côte d'Ivoire",
  ML: 'Mali',
  BF: 'Burkina Faso',
  NE: 'Niger',
  TG: 'Togo',
  BJ: 'Bénin',
  GW: 'Guinée-Bissau',
}

const props = defineProps<{ aggregator: AggregatorRate }>()

const open = ref(false)

// Unique countries from operators
const countryElements = computed(() => {
  const seen = new Set<string>()
  return props.aggregator.operators
    .filter((op) => op.country_code && !seen.has(op.country_code) && seen.add(op.country_code))
    .map((op) => ({
      name: COUNTRY_NAMES[op.country_code!] ?? op.country_code!,
      value: op.country_code!,
      country_image_url: `https://flagcdn.com/16x12/${op.country_code!.toLowerCase()}.png`,
    }))
})

const selectedCountryCode = ref(countryElements.value[0]?.value ?? '')

// Operators filtered by selected country
const filteredOperators = computed(() =>
  props.aggregator.operators.filter((op) => op.country_code === selectedCountryCode.value),
)

const operatorElements = computed(() =>
  filteredOperators.value.map((op) => ({ name: op.name, value: op.id })),
)

const selectedOperatorId = ref(filteredOperators.value[0]?.id ?? '')

// Reset operator when country changes
watch(selectedCountryCode, () => {
  selectedOperatorId.value = filteredOperators.value[0]?.id ?? ''
})

const selectedOperator = computed(
  () => props.aggregator.operators.find((op) => op.id === selectedOperatorId.value) ?? null,
)

const form = reactive({
  collect_percent: 0,
  collect_fixed: 0,
  transfer_percent: 0,
  transfer_fixed: 0,
})

function syncFormFromOperator() {
  if (selectedOperator.value) {
    form.collect_percent = selectedOperator.value.collect_percent
    form.collect_fixed = selectedOperator.value.collect_fixed
    form.transfer_percent = selectedOperator.value.transfer_percent
    form.transfer_fixed = selectedOperator.value.transfer_fixed
  }
}

watch(selectedOperator, syncFormFromOperator, { immediate: true })
watch(open, (val) => {
  if (val) syncFormFromOperator()
})

const collectSimulation = computed(() => form.collect_fixed + 10000 * (form.collect_percent / 100))
const transferSimulation = computed(
  () => form.transfer_fixed + 10000 * (form.transfer_percent / 100),
)

const { mutateAsync, isPending } = useUpdateAggregatorOperatorRateMutation()

async function submit() {
  if (!selectedOperatorId.value) return
  await mutateAsync({
    aggregatorId: props.aggregator.id,
    data: {
      operator_id: selectedOperatorId.value,
      collect_percent: form.collect_percent,
      collect_fixed: form.collect_fixed,
      transfer_percent: form.transfer_percent,
      transfer_fixed: form.transfer_fixed,
    },
  })
  open.value = false
}
</script>
