<template>
  <span
    class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border"
    :class="config.classes"
  >
    <component :is="config.icon" :size="12" />
    {{ config.label }}
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { CheckCircle, PauseCircle, Clock } from 'lucide-vue-next'

const props = defineProps<{ status: 'active' | 'completed' | 'suspended' }>()

const config = computed(() => {
  const map = {
    active: {
      label: 'Actif',
      icon: CheckCircle,
      classes: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    completed: {
      label: 'Terminé',
      icon: Clock,
      classes: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    suspended: {
      label: 'Suspendu',
      icon: PauseCircle,
      classes: 'bg-orange-50 text-orange-700 border-orange-200',
    },
  }
  return map[props.status]
})
</script>
