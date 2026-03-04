<template>
  <CommonModal v-model:open="open" background-color="bg-white">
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
        <component :is="titleIcon" class="w-4 h-4 text-primary" />
        <span>{{ modalTitle }}</span>
      </div>
    </template>

    <template #content>
      <div class="pb-4 space-y-4">
        <!-- Corridor info -->
        <div class="flex items-center gap-2 text-sm font-medium text-foreground">
          <template v-if="isLocal">
            <img
              v-if="(fee as LocalFee).country.flag"
              :src="(fee as LocalFee).country.flag"
              :alt="(fee as LocalFee).country.iso_code"
              class="w-5 h-4 shadow-sm"
            />
            <span>{{ (fee as LocalFee).country.name }}</span>
            <span class="text-muted-foreground mx-1">·</span>
            <span
              class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-white text-xs font-medium"
              :style="{ backgroundColor: (fee as LocalFee).operator.color }"
            >
              {{ (fee as LocalFee).operator.name }}
            </span>
          </template>
          <template v-else>
            <img
              v-if="(fee as UemoaCorridorFee | ExternalCorridorFee).from_country.flag"
              :src="(fee as UemoaCorridorFee | ExternalCorridorFee).from_country.flag"
              :alt="(fee as UemoaCorridorFee | ExternalCorridorFee).from_country.iso_code"
              class="w-5 h-4 shadow-sm"
            />
            <span class="text-neutral-400">→</span>
            <img
              v-if="(fee as UemoaCorridorFee | ExternalCorridorFee).to_country.flag"
              :src="(fee as UemoaCorridorFee | ExternalCorridorFee).to_country.flag"
              :alt="(fee as UemoaCorridorFee | ExternalCorridorFee).to_country.iso_code"
              class="w-5 h-4 shadow-sm"
            />
            <span>
              {{ (fee as UemoaCorridorFee | ExternalCorridorFee).from_country.name }} vers
              {{ (fee as UemoaCorridorFee | ExternalCorridorFee).to_country.name }}
            </span>
          </template>
        </div>

        <!-- Zone banner (external only) -->
        <div
          v-if="feeType === 'external'"
          class="px-4 py-3 rounded-lg bg-primary/5 border border-primary/20 text-sm text-primary font-medium"
        >
          Zone: {{ (fee as ExternalCorridorFee).zone }}
        </div>

        <!-- Statut toggle -->
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium">Statut</p>
            <p class="text-xs text-muted-foreground">Activer ce corridor</p>
          </div>
          <button
            type="button"
            class="relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none"
            :class="form.status === 'active' ? 'bg-primary' : 'bg-neutral-300'"
            @click="toggleStatus"
          >
            <span
              class="inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform"
              :class="form.status === 'active' ? 'translate-x-6' : 'translate-x-1'"
            />
          </button>
        </div>

        <!-- Frais fixe + variable -->
        <div class="grid grid-cols-2 gap-3">
          <div class="space-y-1.5">
            <label class="text-sm font-medium">Frais fixe (XOF)</label>
            <input
              v-model.number="form.fixed_fee"
              type="number"
              min="0"
              class="w-full h-10 px-3 rounded-lg border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
          <div class="space-y-1.5">
            <label class="text-sm font-medium">Frais variable (%)</label>
            <input
              v-model.number="form.variable_fee"
              type="number"
              min="0"
              step="0.1"
              class="w-full h-10 px-3 rounded-lg border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
        </div>

        <!-- Frais min + max -->
        <div class="grid grid-cols-2 gap-3">
          <div class="space-y-1.5">
            <label class="text-sm font-medium">Frais minimum (XOF)</label>
            <input
              v-model.number="form.min_fee"
              type="number"
              min="0"
              class="w-full h-10 px-3 rounded-lg border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
          <div class="space-y-1.5">
            <label class="text-sm font-medium">Frais maximum (XOF)</label>
            <input
              v-model.number="form.max_fee"
              type="number"
              min="0"
              class="w-full h-10 px-3 rounded-lg border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
        </div>

        <!-- Simulation -->
        <div class="rounded-lg bg-secondary border border-neutral-200 px-4 py-3 space-y-1">
          <p class="text-sm font-semibold text-foreground">Simulation (pour 200 000 XOF)</p>
          <p class="text-2xl font-medium text-primary">
            {{ simulatedFee.toLocaleString('fr-FR') }} XOF
          </p>
          <p class="text-xs text-muted-foreground">
            Calcul: {{ form.fixed_fee }} + (200 000 × {{ form.variable_fee }}%)
          </p>
        </div>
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
import { Pencil, Save, MapPin, Globe, ArrowLeftRight } from 'lucide-vue-next'
import CommonModal from '@/shared/components/common/commonModal.vue'
import { Button } from '@/shared/components/ui/button'
import {
  useUpdateExternalCorridorMutation,
  useUpdateLocalFeeMutation,
  useUpdateUemoaCorridorMutation,
} from '../../../composables/useCorridorsQueries'
import type {
  AnyFee,
  ExternalCorridorFee,
  FeeType,
  LocalFee,
  UemoaCorridorFee,
} from '../../../services/corridors-type'

const props = defineProps<{
  fee: AnyFee
  feeType: FeeType
}>()

const open = ref(false)

const isLocal = computed(() => props.feeType === 'local')

const modalTitle = computed(() => {
  if (props.feeType === 'local') return 'Frais locaux'
  if (props.feeType === 'uemoa') return 'Frais Transfert UEMOA'
  return 'Frais Hors UEMOA'
})

const titleIcon = computed(() => {
  if (props.feeType === 'local') return MapPin
  if (props.feeType === 'uemoa') return Globe
  return ArrowLeftRight
})

const form = reactive({
  fixed_fee: props.fee.fixed_fee,
  variable_fee: props.fee.variable_fee,
  min_fee: props.fee.min_fee,
  max_fee: props.fee.max_fee,
  status: props.fee.status,
})

watch(
  () => props.fee,
  (fee) => {
    form.fixed_fee = fee.fixed_fee
    form.variable_fee = fee.variable_fee
    form.min_fee = fee.min_fee
    form.max_fee = fee.max_fee
    form.status = fee.status
  },
)

watch(open, (val) => {
  if (val) {
    form.fixed_fee = props.fee.fixed_fee
    form.variable_fee = props.fee.variable_fee
    form.min_fee = props.fee.min_fee
    form.max_fee = props.fee.max_fee
    form.status = props.fee.status
  }
})

function toggleStatus() {
  form.status = form.status === 'active' ? 'inactive' : 'active'
}

const simulatedFee = computed(() => {
  return form.fixed_fee + 200000 * (form.variable_fee / 100)
})

const { mutateAsync: updateLocal, isPending: localPending } = useUpdateLocalFeeMutation()
const { mutateAsync: updateUemoa, isPending: uemoaPending } = useUpdateUemoaCorridorMutation()
const { mutateAsync: updateExternal, isPending: externalPending } =
  useUpdateExternalCorridorMutation()

const isPending = computed(() => localPending.value || uemoaPending.value || externalPending.value)

async function submit() {
  const payload = {
    fixed_fee: form.fixed_fee,
    variable_fee: form.variable_fee,
    min_fee: form.min_fee,
    max_fee: form.max_fee,
    status: form.status,
  }

  if (props.feeType === 'local') {
    await updateLocal({ id: props.fee.id, data: payload })
  } else if (props.feeType === 'uemoa') {
    await updateUemoa({ id: props.fee.id, data: payload })
  } else {
    await updateExternal({ id: props.fee.id, data: payload })
  }

  open.value = false
}
</script>
