<template>
  <CommonModal v-model:open="open">
    <template #trigger>
      <button
        class="p-1.5 rounded-md hover:bg-neutral-100 transition-colors text-neutral-500 hover:text-neutral-700"
        title="Modifier la destination"
      >
        <Pencil class="w-4 h-4" />
      </button>
    </template>

    <template #title>
      <div class="flex items-center gap-2">
        <img
          :src="flagUrl(destination.iso_code)"
          :alt="destination.iso_code"
          class="w-5 h-3.5 rounded-sm shadow-sm object-cover"
        />
        <span>Modifier {{ destination.country_name }}</span>
      </div>
    </template>

    <template #content>
      <div class="pb-4 space-y-4">
        <p>Configurez les parametres de cette destination</p>

        <!-- Zone + Devise (readonly) -->
        <section class="grid grid-cols-2 gap-3">
          <div class="space-y-1.5">
            <label class="text-xs text-muted-foreground font-medium">Zone</label>
            <!-- <div class="h-10 px-3 rounded-lg border border-neutral-100 bg-neutral-50 flex items-center text-sm text-muted-foreground">
              {{ zoneLabel }}
            </div> -->
            <Input disabled v-model="zoneLabel" placeholder="Zone" />
          </div>
          <div class="space-y-1.5">
            <label class="text-xs text-muted-foreground font-medium">Devise</label>
            <Input disabled v-model="destination.currency" placeholder="Devise" />
          </div>
        </section>

        <!-- Partenaire -->
        <section class="space-y-1.5">
          <label class="text-sm font-medium">Partenaire <span class="text-red-500">*</span></label>
          <CommonSelect
            v-model="form.partner_id"
            title="Sélectionner un partenaire"
            :elements="partnerOptions"
            default-width="w-full"
          />
        </section>

        <!-- Frais fixe + variable -->
        <section class="grid grid-cols-2 gap-3">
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
        </section>

        <!-- Simulation -->
        <section class="rounded-lg bg-secondary border border-neutral-200 px-4 py-3">
          <p class="text-sm font-semibold mb-2">Simulation (pour 100 000 XOF)</p>
          <div class="grid grid-cols-2 gap-2">
            <div>
              <p class="text-xs text-muted-foreground">Frais totaux:</p>
              <p class="text-base font-semibold text-primary">
                {{ simulatedFee.toLocaleString('fr-FR') }} XOF
              </p>
            </div>
            <div>
              <p class="text-xs text-muted-foreground">Montant reçu:</p>
              <p class="text-base font-semibold text-emerald-600">
                {{ simulatedReceived.toLocaleString('fr-FR') }} XOF
              </p>
            </div>
          </div>
        </section>

        <!-- Statut toggle -->
        <section
          class="flex items-center justify-between bg-secondary border border-neutral-200 px-4 py-3 rounded-lg"
        >
          <div>
            <p class="text-sm font-medium">Statut de la destination</p>
            <p class="text-xs text-muted-foreground">Les transferts vers ce pays sont actifs</p>
          </div>
          <button
            type="button"
            class="relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none"
            :class="form.active ? 'bg-primary' : 'bg-neutral-300'"
            @click="form.active = !form.active"
          >
            <span
              class="inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform"
              :class="form.active ? 'translate-x-6' : 'translate-x-1'"
            />
          </button>
        </section>
      </div>
    </template>

    <template #footer>
      <div class="flex gap-2 py-5 w-full justify-end items-center">
        <Button class="text-sm rounded-lg font-medium" variant="outline"> Annuler </Button>
        <Button
          class="text-sm rounded-lg font-medium text-red-500 border-red-200 hover:bg-red-50"
          variant="outline"
          :disabled="deletePending"
          @click="handleDelete"
        >
          <Trash2 class="w-4 h-4 mr-1.5" />
          Supprimer
        </Button>
        <Button
          class="text-sm rounded-lg bg-primary font-normal"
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
import { Pencil, Save, Trash2 } from 'lucide-vue-next'
import CommonModal from '@/shared/components/common/commonModal.vue'
import CommonSelect from '@/shared/components/common/commonSelect.vue'
import { Button } from '@/shared/components/ui/button'
import {
  useUpdateHorsUemoaDestinationMutation,
  useDeleteHorsUemoaDestinationMutation,
} from '../../composables/useHorsUemoaQueries'
import type { HorsUemoaDestination } from '../../services/hors-uemoa-type'
import { HORS_UEMOA_ZONES } from '../../services/hors-uemoa-type'
import { HORS_UEMOA_PARTNERS } from '../../mocks/hors-uemoa.mock'
import Input from '@/shared/components/ui/input/Input.vue'

const props = defineProps<{ destination: HorsUemoaDestination }>()

const flagUrl = (iso: string) => `https://flagcdn.com/w80/${iso.toLowerCase()}.png`

const open = ref(false)

const zoneLabel = computed(
  () =>
    HORS_UEMOA_ZONES.find((z) => z.id === props.destination.zone)?.label ?? props.destination.zone,
)

const form = reactive({
  partner_id: props.destination.partner.id,
  fixed_fee: props.destination.fixed_fee,
  variable_fee: props.destination.variable_fee,
  status: props.destination.status,
  active: props.destination.active,
})

watch(open, (val) => {
  if (val) {
    form.partner_id = props.destination.partner.id
    form.fixed_fee = props.destination.fixed_fee
    form.variable_fee = props.destination.variable_fee
    form.status = props.destination.status
    form.active = props.destination.active
  }
})

const partnerOptions = Object.values(HORS_UEMOA_PARTNERS).map((p) => ({ name: p.name, value: p.id }))

const simulatedFee = computed(() => form.fixed_fee + 100000 * (form.variable_fee / 100))
const simulatedReceived = computed(() => 100000 - simulatedFee.value)

const { mutateAsync, isPending } = useUpdateHorsUemoaDestinationMutation()
const { mutateAsync: deleteDestination, isPending: deletePending } =
  useDeleteHorsUemoaDestinationMutation()

async function submit() {
  await mutateAsync({
    id: props.destination.id,
    data: {
      partner_id: form.partner_id,
      fixed_fee: form.fixed_fee,
      variable_fee: form.variable_fee,
      status: form.status,
      active: form.active,
    },
  })
  open.value = false
}

async function handleDelete() {
  await deleteDestination(props.destination.id)
  open.value = false
}
</script>
