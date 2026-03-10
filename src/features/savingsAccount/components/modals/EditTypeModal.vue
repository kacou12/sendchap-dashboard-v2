<template>
  <CommonModal v-model:open="open">
    <template #trigger>
      <slot name="trigger" />
    </template>

    <template #title>
      <div class="flex items-center gap-2">Modifier le type de coffre</div>
    </template>

    <template #content>
      <div class="space-y-3 font-worksans pt-1">
        <p class="text-sm text-muted-foreground">Modifiez les paramètres de ce type de coffre d'épargne</p>

        <div class="space-y-3">
          <div class="space-y-1.5">
            <label class="text-sm font-medium">Nom du coffre</label>
            <input
              v-model="form.name"
              type="text"
              class="w-full h-9 rounded-md border border-input bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div class="space-y-1.5">
              <label class="text-sm font-medium">Durée (jours)</label>
              <input
                v-model.number="form.duration"
                type="number"
                class="w-full h-9 rounded-md border border-input bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div class="space-y-1.5">
              <label class="text-sm font-medium">Taux de rendement (%)</label>
              <input
                v-model.number="form.annual_rate"
                type="number"
                step="0.1"
                class="w-full h-9 rounded-md border border-input bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          <div class="space-y-1.5">
            <label class="text-sm font-medium">Montant minimum (XOF)</label>
            <input
              v-model.number="form.min_amount"
              type="number"
              class="w-full h-9 rounded-md border border-input bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div class="space-y-1.5">
            <label class="text-sm font-medium">Description</label>
            <input
              v-model="form.description"
              type="text"
              class="w-full h-9 rounded-md border border-input bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <!-- Preview -->
          <div class="bg-emerald-50 border border-emerald-100 rounded-lg p-3 space-y-2">
            <p class="text-sm font-semibold text-emerald-800">Aperçu des rendements (base 365 jours)</p>
            <div class="grid grid-cols-2 gap-y-2 text-sm">
              <div>
                <p class="text-xs text-muted-foreground">Taux journalier</p>
                <p class="font-bold">{{ dailyRate }}% / jour</p>
                <p class="text-xs text-emerald-600">+{{ dailyGainMin }} XOF/jour min.</p>
              </div>
              <div>
                <p class="text-xs text-muted-foreground">Rendement effectif ({{ form.duration }}j)</p>
                <p class="font-bold text-emerald-600">{{ effectiveYield }}%</p>
              </div>
              <div>
                <p class="text-xs text-muted-foreground">Gain min. à l'échéance</p>
                <p class="font-semibold">+{{ gainAtMaturity }} XOF</p>
              </div>
              <div>
                <p class="text-xs text-muted-foreground">Gain journalier min.</p>
                <p class="font-semibold">+{{ dailyGainMin }} XOF</p>
              </div>
            </div>
            <p class="text-xs text-muted-foreground border-t pt-2">
              Formule: Intérêt = Capital x (Taux annuel / 365) x Nombre de jours
            </p>
          </div>
        </div>
      </div>
    </template>

    <template #footer>
      <div class="flex gap-2 pb-4 w-full">
        <Button variant="outline" class="flex-1 text-sm rounded-lg" @click="open = false">Annuler</Button>
        <Button class="flex-1 text-sm rounded-lg" :disabled="isSaving" @click="handleSave">
          {{ isSaving ? 'Enregistrement...' : 'Enregistrer les modifications' }}
        </Button>
      </div>
    </template>
  </CommonModal>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { Button } from '@/shared/components/ui/button'
import CommonModal from '@/shared/components/common/commonModal.vue'
import { useToast } from 'vue-toastification'
import { useSavingsAccountTypeMutations } from '../../composables/useSavingsAccountQueries'
import type { SavingsAccountType } from '../../services/savings-account-type'

const props = defineProps<{ type: SavingsAccountType }>()

const open = ref(false)
const toast = useToast()
const { updateType, isSaving } = useSavingsAccountTypeMutations()

const form = reactive({ ...props.type })

const dailyRateDecimal = computed(() => form.annual_rate / 365 / 100)
const dailyRate = computed(() => ((form.annual_rate / 365) * 100).toFixed(4))
const effectiveYield = computed(() =>
  ((form.annual_rate / 365) * form.duration).toFixed(2),
)
const dailyGainMin = computed(() =>
  new Intl.NumberFormat('fr-FR').format(Math.round(form.min_amount * dailyRateDecimal.value)),
)
const gainAtMaturity = computed(() =>
  new Intl.NumberFormat('fr-FR').format(
    Math.round(form.min_amount * dailyRateDecimal.value * form.duration),
  ),
)

const handleSave = async () => {
  await updateType(form)
  toast.success(`Type "${form.name}" mis à jour`)
  open.value = false
}
</script>
