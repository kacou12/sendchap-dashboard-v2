<template>
  <article
    class="relative bg-white border rounded-xl px-5 py-4 flex items-start gap-4 transition-opacity"
    :class="notification.is_read ? 'opacity-70' : ''"
    :style="{ borderLeftWidth: '4px', borderLeftColor: config.borderColor }"
  >
    <!-- Icon -->
    <div
      class="shrink-0 w-9 h-9 rounded-full flex items-center justify-center mt-0.5"
      :style="{ backgroundColor: config.iconBg }"
    >
      <CheckCircle2
        v-if="notification.severity === 'success'"
        class="w-4.5 h-4.5"
        :style="{ color: config.iconColor }"
      />
      <AlertTriangle
        v-else
        class="w-4.5 h-4.5"
        :style="{ color: config.iconColor }"
      />
    </div>

    <!-- Body -->
    <div class="flex-1 min-w-0 space-y-1.5">
      <p class="text-sm font-semibold text-foreground leading-snug">{{ notification.title }}</p>
      <p class="text-sm text-muted-foreground leading-snug">{{ notification.message }}</p>

      <!-- Footer: category badge + time + unread dot -->
      <div class="flex items-center gap-2 pt-0.5 flex-wrap">
        <!-- Category badge -->
        <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-gray-200 bg-gray-50 text-xs text-muted-foreground">
          <component :is="categoryIcon" class="w-3 h-3" />
          {{ NOTIFICATION_CATEGORY_LABEL[notification.category] }}
        </span>
        <!-- Time -->
        <span class="text-xs text-muted-foreground">{{ notification.time_label }}</span>
        <!-- Unread dot -->
        <span
          v-if="!notification.is_read"
          class="w-2 h-2 rounded-full bg-emerald-500 shrink-0"
        />
      </div>
    </div>

    <!-- Actions -->
    <div class="flex items-center gap-1 shrink-0">
      <button
        v-if="!notification.is_read"
        class="w-7 h-7 flex items-center justify-center rounded-md text-muted-foreground hover:text-emerald-600 hover:bg-emerald-50 transition-colors"
        title="Marquer comme lu"
        @click="emit('read', notification.id)"
      >
        <Check class="w-4 h-4" />
      </button>
      <button
        class="w-7 h-7 flex items-center justify-center rounded-md text-muted-foreground hover:text-red-500 hover:bg-red-50 transition-colors"
        title="Supprimer"
        @click="emit('dismiss', notification.id)"
      >
        <X class="w-4 h-4" />
      </button>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { AlertTriangle, CheckCircle2, Check, X, Wallet, User, ArrowLeftRight } from 'lucide-vue-next'
import {
  NOTIFICATION_SEVERITY_CONFIG,
  NOTIFICATION_CATEGORY_LABEL,
} from '../services/notifications-uemoa-constants'
import type { NotificationUemoa } from '../services/notifications-uemoa-type'

const props = defineProps<{ notification: NotificationUemoa }>()
const emit = defineEmits<{ read: [id: string]; dismiss: [id: string] }>()

const config = computed(() => NOTIFICATION_SEVERITY_CONFIG[props.notification.severity])

const categoryIcon = computed(() => {
  const map = { portefeuille: Wallet, transaction: ArrowLeftRight, kyc: User }
  return map[props.notification.category]
})
</script>
