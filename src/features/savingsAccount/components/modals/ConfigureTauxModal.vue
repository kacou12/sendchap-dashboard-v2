<template>
  <CommonModal v-model:open="open">
    <template #trigger>
      <Button variant="outline" class="gap-1.5 text-sm">
        <Percent :size="16" />
        Configurer les taux
      </Button>
    </template>

    <template #title>
      <div class="flex items-center gap-2">
        <Percent class="w-4 h-4" />
        Configuration des taux
      </div>
    </template>

    <template #content>
      <div class="space-y-4 font-worksans pt-1">
        <p class="text-sm text-muted-foreground">Modifiez les paramètres des types de coffres</p>

        <div class="space-y-3 max-h-96 overflow-y-auto pr-1">
          <div
            v-for="typeForm in typeForms"
            :key="typeForm.id"
            class="border rounded-lg p-4 space-y-3"
          >
            <div class="flex justify-between items-center">
              <p class="font-semibold text-sm">{{ typeForm.name }}</p>
              <Switch v-model:checked="typeForm.active" />
            </div>
            <div class="grid grid-cols-3 gap-3">
              <div class="space-y-1">
                <label class="text-xs text-muted-foreground">Durée (jours)</label>
                <input
                  v-model.number="typeForm.duration"
                  type="number"
                  class="w-full h-8 rounded-md border border-input bg-white px-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div class="space-y-1">
                <label class="text-xs text-muted-foreground">Taux annuel (%)</label>
                <input
                  v-model.number="typeForm.annual_rate"
                  type="number"
                  step="0.1"
                  class="w-full h-8 rounded-md border border-input bg-white px-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div class="space-y-1">
                <label class="text-xs text-muted-foreground">Montant min (XOF)</label>
                <input
                  v-model.number="typeForm.min_amount"
                  type="number"
                  class="w-full h-8 rounded-md border border-input bg-white px-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>

    <template #footer>
      <div class="flex gap-2 pb-4 w-full">
        <Button class="flex-1 text-sm rounded-lg" variant="outline" @click="open = false">
          Annuler
        </Button>
        <Button class="flex-1 text-sm rounded-lg" :disabled="isSaving" @click="handleSave">
          {{ isSaving ? 'Enregistrement...' : 'Enregistrer' }}
        </Button>
      </div>
    </template>
  </CommonModal>
</template>

<script setup lang="ts">
import { reactive, ref, watch } from 'vue'
import { Percent } from 'lucide-vue-next'
import { Button } from '@/shared/components/ui/button'
import Switch from '@/shared/components/ui/switch/Switch.vue'
import CommonModal from '@/shared/components/common/commonModal.vue'
import { useToast } from 'vue-toastification'
import { useSavingsAccountTypeMutations } from '../../composables/useSavingsAccountQueries'
import type { SavingsAccountType } from '../../services/savings-account-type'

const props = defineProps<{ types: SavingsAccountType[] }>()
const emit = defineEmits<{ done: [] }>()

const open = ref(false)
const toast = useToast()
const { updateType, isSaving } = useSavingsAccountTypeMutations()

const typeForms = reactive(props.types.map((t) => ({ ...t })))

watch(
  () => props.types,
  (newTypes) => {
    typeForms.splice(0, typeForms.length, ...newTypes.map((t) => ({ ...t })))
  },
)

const handleSave = async () => {
  for (const t of typeForms) {
    await updateType(t)
  }
  toast.success('Taux enregistrés avec succès')
  open.value = false
  emit('done')
}
</script>
