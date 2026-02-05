<!-- components/transactionLogActionBloc.vue -->
<script setup lang="ts">
import { computed } from 'vue'
import { Plus, Edit, Trash2, RotateCw } from 'lucide-vue-next'

interface Props {
  action: 'create' | 'update' | 'delete' | 'relaunch'
}

const props = defineProps<Props>()

const actionConfig = computed(() => {
  const configs = {
    create: {
      label: 'Création',
      icon: Plus,
      bgColor: 'bg-green-50',
      textColor: 'text-green-700',
      borderColor: 'border-green-200',
    },
    update: {
      label: 'Modification',
      icon: Edit,
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-700',
      borderColor: 'border-blue-200',
    },
    delete: {
      label: 'Suppression',
      icon: Trash2,
      bgColor: 'bg-red-50',
      textColor: 'text-red-700',
      borderColor: 'border-red-200',
    },
    relaunch: {
      label: 'Relance',
      icon: RotateCw,
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-700',
      borderColor: 'border-orange-200',
    },
  }

  return configs[props.action]
})
</script>

<template>
  <div
    :class="[
      'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium',
      actionConfig.bgColor,
      actionConfig.textColor,
      actionConfig.borderColor,
    ]"
  >
    <component :is="actionConfig.icon" class="w-3.5 h-3.5" />
    <span>{{ actionConfig.label }}</span>
  </div>
</template>
