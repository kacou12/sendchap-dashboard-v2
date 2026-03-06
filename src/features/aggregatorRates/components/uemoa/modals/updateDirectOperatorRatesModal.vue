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
        <!-- Operator + country subtitle -->
        <p class="text-sm text-muted-foreground font-medium">
          {{ operator.name }} ({{ operator.country.name }})
        </p>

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
          :disabled="isPending"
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
import { Button } from '@/shared/components/ui/button'
import { useUpdateDirectOperatorRateMutation } from '../../../composables/useAggregatorRatesQueries'
import type { DirectOperatorRate } from '../../../services/aggregator-rates-type'

const props = defineProps<{ operator: DirectOperatorRate }>()

const open = ref(false)

const form = reactive({
  collect_percent: props.operator.collect_percent,
  collect_fixed: props.operator.collect_fixed,
  transfer_percent: props.operator.transfer_percent,
  transfer_fixed: props.operator.transfer_fixed,
})

watch(open, (val) => {
  if (val) {
    form.collect_percent = props.operator.collect_percent
    form.collect_fixed = props.operator.collect_fixed
    form.transfer_percent = props.operator.transfer_percent
    form.transfer_fixed = props.operator.transfer_fixed
  }
})

const collectSimulation = computed(() => form.collect_fixed + 10000 * (form.collect_percent / 100))
const transferSimulation = computed(
  () => form.transfer_fixed + 10000 * (form.transfer_percent / 100),
)

const { mutateAsync, isPending } = useUpdateDirectOperatorRateMutation()

async function submit() {
  await mutateAsync({
    id: props.operator.id,
    data: {
      collect_percent: form.collect_percent,
      collect_fixed: form.collect_fixed,
      transfer_percent: form.transfer_percent,
      transfer_fixed: form.transfer_fixed,
    },
  })
  open.value = false
}
</script>
