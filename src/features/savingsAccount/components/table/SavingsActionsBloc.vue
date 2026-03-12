<template>
  <div class="flex items-center gap-1">
    <!-- View details -->
    <SavingsDetailsModal :client="client">
      <template #trigger>
        <button
          class="p-1.5 rounded-md hover:bg-gray-100 text-muted-foreground hover:text-foreground transition-colors"
          title="Voir les détails"
        >
          <Eye :size="16" />
        </button>
      </template>
    </SavingsDetailsModal>

    <!-- History -->
    <SavingsHistoryModal :client="client">
      <template #trigger>
        <button
          class="p-1.5 rounded-md hover:bg-gray-100 text-muted-foreground hover:text-foreground transition-colors"
          title="Historique"
        >
          <History :size="16" />
        </button>
      </template>
    </SavingsHistoryModal>

    <!-- Suspend -->
    <SavingsSuspendModal v-if="client.status === 'active'" :client="client">
      <template #trigger>
        <button
          class="p-1.5 rounded-md hover:bg-orange-50 text-muted-foreground hover:text-orange-600 transition-colors"
          title="Suspendre"
        >
          <PauseCircle :size="16" />
        </button>
      </template>
    </SavingsSuspendModal>
  </div>
</template>

<script setup lang="ts">
import { Eye, History, PauseCircle } from 'lucide-vue-next'
import type { SavingsAccountClient } from '../../services/savings-account-type'
import SavingsDetailsModal from '../modals/SavingsDetailsModal.vue'
import SavingsHistoryModal from '../modals/SavingsHistoryModal.vue'
import SavingsSuspendModal from '../modals/SavingsSuspendModal.vue'

defineProps<{ client: SavingsAccountClient }>()
</script>
