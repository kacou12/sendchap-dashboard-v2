<template>
  <CommonModal v-model:open="open">
    <template #trigger>
      <slot>
        <Button class="gap-2 shrink-0">
          <Plus class="w-4 h-4" />
          Ajouter une destination
        </Button>
      </slot>
    </template>

    <template #title>
      <div class="flex items-center gap-2">
        <MapPin class="w-4 h-4 text-primary" />
        <span>Ajouter une destination</span>
      </div>
    </template>

    <template #content>
      <div class="pb-4 space-y-4">
        <!-- Country name + ISO code -->
        <div class="grid grid-cols-2 gap-3">
          <div class="space-y-1.5">
            <label class="text-sm font-medium">Nom du pays <span class="text-red-500">*</span></label>
            <input
              v-model="form.country_name"
              type="text"
              placeholder="Ex: Maroc"
              class="w-full h-10 px-3 rounded-lg border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
          <div class="space-y-1.5">
            <label class="text-sm font-medium">Code ISO <span class="text-red-500">*</span></label>
            <input
              v-model="form.iso_code"
              type="text"
              maxlength="2"
              placeholder="Ex: MA"
              class="w-full h-10 px-3 rounded-lg border border-neutral-200 text-sm uppercase focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
        </div>

        <!-- Zone + Devise -->
        <div class="grid grid-cols-2 gap-3">
          <div class="space-y-1.5">
            <label class="text-sm font-medium">Zone géographique <span class="text-red-500">*</span></label>
            <CommonSelect
              v-model="form.zone"
              title="Sélectionner une zone"
              :elements="zoneOptions"
              default-width="w-full"
            />
          </div>
          <div class="space-y-1.5">
            <label class="text-sm font-medium">Devise <span class="text-red-500">*</span></label>
            <input
              v-model="form.currency"
              type="text"
              placeholder="Ex: MAD"
              class="w-full h-10 px-3 rounded-lg border border-neutral-200 text-sm uppercase focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
        </div>

        <!-- Partenaire -->
        <div class="space-y-1.5">
          <label class="text-sm font-medium">Partenaire <span class="text-red-500">*</span></label>
          <div class="relative">
            <select
              v-model="form.partner_id"
              class="w-full h-10 pl-9 pr-3 rounded-lg border border-neutral-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 appearance-none"
            >
              <option value="" disabled>Sélectionner un partenaire</option>
              <option v-for="p in Object.values(HORS_UEMOA_PARTNERS)" :key="p.id" :value="p.id">
                {{ p.name }}
              </option>
            </select>
            <span
              v-if="selectedPartner"
              class="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full shrink-0"
              :style="{ backgroundColor: selectedPartner.color }"
            />
          </div>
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

        <!-- Warning banner -->
        <div class="rounded-lg bg-orange-50 border border-orange-200 px-4 py-3 flex items-start gap-2">
          <AlertTriangle class="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
          <p class="text-xs text-orange-700">
            La destination sera créée avec le statut <span class="font-semibold">En attente</span>.
            Elle devra être activée manuellement après validation.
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
          :disabled="isPending || !isFormValid"
          @click="submit"
        >
          <span v-if="isPending" class="flex items-center gap-2">
            <span class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            Ajout en cours...
          </span>
          <span v-else class="flex items-center gap-1.5">
            <Plus class="w-4 h-4" />
            Ajouter la destination
          </span>
        </Button>
      </div>
    </template>
  </CommonModal>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { Plus, MapPin, AlertTriangle } from 'lucide-vue-next'
import CommonModal from '@/shared/components/common/commonModal.vue'
import CommonSelect from '@/shared/components/common/commonSelect.vue'
import { Button } from '@/shared/components/ui/button'
import { useCreateHorsUemoaDestinationMutation } from '../../composables/useHorsUemoaQueries'
import { HORS_UEMOA_ZONES, type HorsUemoaZone } from '../../services/hors-uemoa-type'
import { HORS_UEMOA_PARTNERS } from '../../mocks/hors-uemoa.mock'

const zoneOptions = HORS_UEMOA_ZONES.map((z) => ({ name: z.label, value: z.id }))

const open = ref(false)

const form = reactive({
  country_name: '',
  iso_code: '',
  zone: '' as HorsUemoaZone | '',
  currency: '',
  partner_id: '',
  fixed_fee: 0,
  variable_fee: 0,
})

const selectedPartner = computed(
  () => Object.values(HORS_UEMOA_PARTNERS).find((p) => p.id === form.partner_id) ?? null,
)

const isFormValid = computed(
  () =>
    form.country_name.trim() &&
    form.iso_code.trim() &&
    form.zone &&
    form.currency.trim() &&
    form.partner_id,
)

const { mutateAsync, isPending } = useCreateHorsUemoaDestinationMutation()

async function submit() {
  if (!isFormValid.value || !form.zone) return
  await mutateAsync({
    country_name: form.country_name,
    iso_code: form.iso_code.toUpperCase(),
    zone: form.zone,
    currency: form.currency.toUpperCase(),
    partner_id: form.partner_id,
    fixed_fee: form.fixed_fee,
    variable_fee: form.variable_fee,
  })
  open.value = false
  form.country_name = ''
  form.iso_code = ''
  form.zone = ''
  form.currency = ''
  form.partner_id = ''
  form.fixed_fee = 0
  form.variable_fee = 0
}
</script>
