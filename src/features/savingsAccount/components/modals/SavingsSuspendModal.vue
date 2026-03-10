<template>
  <CommonModal v-model:open="open">
    <template #trigger>
      <slot name="trigger" />
    </template>

    <template #title>
      <div class="flex items-center gap-2">
        <PauseCircle class="w-4 h-4 text-orange-500" />
        <span class="text-orange-600">Suspendre le coffre</span>
      </div>
    </template>

    <template #content>
      <div class="space-y-4 font-worksans pt-1">
        <div class="text-sm text-muted-foreground">
          <p class="font-medium text-foreground">
            {{ client.user.firstname }} {{ client.user.lastname }} — {{ client.user.phone }}
          </p>
          <p class="mt-0.5">Coffre {{ client.coffre_id }} · {{ client.type.name }}</p>
        </div>

        <div class="bg-orange-50 border border-orange-200 rounded-lg p-3 text-sm text-orange-800">
          Attention : La suspension arrêtera immédiatement le calcul des intérêts. Le client ne pourra plus effectuer de dépôts complémentaires.
        </div>
      </div>
    </template>

    <template #footer>
      <div class="flex gap-2 pb-4 w-full">
        <Button variant="outline" class="flex-1 text-sm rounded-lg" @click="open = false">Annuler</Button>
        <Button
          variant="destructive"
          class="flex-1 text-sm rounded-lg gap-1.5"
          :disabled="isSuspending"
          @click="handleSuspend"
        >
          <PauseCircle class="w-4 h-4" />
          {{ isSuspending ? 'Suspension...' : 'Confirmer la suspension' }}
        </Button>
      </div>
    </template>
  </CommonModal>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { PauseCircle } from 'lucide-vue-next'
import { Button } from '@/shared/components/ui/button'
import CommonModal from '@/shared/components/common/commonModal.vue'
import { useToast } from 'vue-toastification'
import { useSavingsAccountMutations } from '../../composables/useSavingsAccountQueries'
import type { SavingsAccountClient } from '../../services/savings-account-type'

const props = defineProps<{ client: SavingsAccountClient }>()

const open = ref(false)
const toast = useToast()
const { suspendAccount, isSuspending } = useSavingsAccountMutations()

const handleSuspend = async () => {
  await suspendAccount(props.client.coffre_id)
  toast.success(`Coffre ${props.client.coffre_id} suspendu`)
  open.value = false
}
</script>
