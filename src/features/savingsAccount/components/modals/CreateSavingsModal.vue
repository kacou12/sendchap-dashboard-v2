<template>
  <CommonModal v-model:open="open">
    <template #trigger>
      <Button class="gap-1.5 text-sm">
        <Plus :size="16" />
        Nouveau coffre
      </Button>
    </template>

    <template #title>
      <div class="flex items-center gap-2">
        <Lock class="w-4 h-4" />
        Créer un nouveau coffre
      </div>
    </template>

    <template #content>
      <div class="space-y-3 font-worksans pt-1">
        <p class="text-sm text-muted-foreground">Ouvrez un coffre d'épargne bloqué pour un client</p>

        <!-- User ID -->
        <div class="space-y-1.5">
          <label class="text-sm font-medium">ID Utilisateur</label>
          <input
            v-model="form.user_id"
            type="text"
            placeholder="USR-XXXX"
            class="w-full h-9 rounded-md border border-input bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <!-- Type select -->
        <div class="space-y-1.5">
          <label class="text-sm font-medium">Type de coffre</label>
          <div class="relative">
            <select
              v-model="form.type_id"
              class="w-fit min-w-50 h-9 rounded-md border border-input bg-white px-3 text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-primary/20 pr-8"
            >
              <option value="" disabled>Sélectionnez un type</option>
              <option v-for="t in types" :key="t.id" :value="t.id">
                {{ t.name }} — {{ t.annual_rate }}%
              </option>
            </select>
            <ChevronDown class="absolute right-2 top-2.5 w-4 h-4 text-muted-foreground pointer-events-none" />
          </div>
          <div v-if="selectedType" class="flex items-center gap-2 mt-1">
            <span
              class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20"
            >
              {{ selectedType.name }}
              <span class="text-muted-foreground">{{ selectedType.annual_rate }}%</span>
            </span>
          </div>
        </div>

        <!-- Amount -->
        <div class="space-y-1.5">
          <label class="text-sm font-medium">Montant à bloquer (XOF)</label>
          <input
            v-model.number="form.amount"
            type="number"
            placeholder="Montant"
            :min="selectedType?.min_amount ?? 0"
            class="w-full h-9 rounded-md border border-input bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          <p v-if="selectedType" class="text-xs text-muted-foreground">
            Minimum : {{ formatAmount(selectedType.min_amount) }}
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
          class="flex-1 text-sm rounded-lg gap-1.5"
          :disabled="!isValid || isCreating"
          @click="handleCreate"
        >
          <Lock class="w-4 h-4" />
          {{ isCreating ? 'Création...' : 'Créer le coffre' }}
        </Button>
      </div>
    </template>
  </CommonModal>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { ChevronDown, Lock, Plus } from 'lucide-vue-next'
import { Button } from '@/shared/components/ui/button'
import CommonModal from '@/shared/components/common/commonModal.vue'
import { useToast } from 'vue-toastification'
import { useSavingsAccountMutations } from '../../composables/useSavingsAccountQueries'
import type { SavingsAccountType } from '../../services/savings-account-type'

const props = defineProps<{ types: SavingsAccountType[] }>()
const emit = defineEmits<{ done: [] }>()

const open = ref(false)
const toast = useToast()
const { createAccount, isCreating } = useSavingsAccountMutations()

const form = reactive({ user_id: '', type_id: '', amount: 0 })

const selectedType = computed(() => props.types.find((t) => t.id === form.type_id))

const isValid = computed(
  () =>
    form.user_id.trim() &&
    form.type_id &&
    form.amount >= (selectedType.value?.min_amount ?? 1),
)

const formatAmount = (v: number) => new Intl.NumberFormat('fr-FR').format(v) + ' XOF'

const handleCreate = async () => {
  if (!isValid.value) return
  await createAccount({ user_id: form.user_id, type_id: form.type_id, amount: form.amount })
  toast.success('Coffre créé avec succès')
  open.value = false
  emit('done')
}
</script>
