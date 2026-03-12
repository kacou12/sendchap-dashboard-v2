<template>
  <div class="px-4 space-y-5">
    <!-- Header -->
    <header class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
      <div class="space-y-0.5">
        <h1 class="text-xl font-bold font-merriweathersans">Notifications</h1>
        <p class="text-sm text-muted-foreground">
          {{ unreadCount }} notification{{ unreadCount !== 1 ? 's' : '' }} non lue{{ unreadCount !== 1 ? 's' : '' }}
        </p>
      </div>
      <button
        v-if="unreadCount > 0"
        class="flex items-center gap-1.5 px-3 h-9 rounded-lg border border-input bg-white text-sm text-foreground hover:bg-gray-50 transition-colors"
        @click="markAllRead"
      >
        <Check class="w-4 h-4" />
        Tout marquer comme lu
      </button>
    </header>

    <!-- Tabs -->
    <CommonTabs
      :tabs="tabs"
      v-model:active-tab="activeTab"
      :full-width="false"
      align="left"
      mode="full-color"
    >
      <!-- Badge count dans le tab "non-lues" -->
      <template #icon-non-lues>
        <span
          v-if="unreadCount > 0"
          class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-red-500 text-white text-[10px] font-bold"
        >
          {{ unreadCount }}
        </span>
      </template>

      <!-- Content : même template pour tous les tabs -->
      <template v-for="tab in tabs" :key="tab.id" #[tab.id]>
        <div class="mt-4 space-y-3">
          <!-- Empty state -->
          <div
            v-if="filteredNotifications.length === 0"
            class="cardContainer border rounded-xl bg-white py-16 flex flex-col items-center justify-center gap-3"
          >
            <Bell class="w-10 h-10 text-muted-foreground opacity-40" />
            <p class="text-sm text-muted-foreground">Aucune notification</p>
          </div>

          <!-- List -->
          <NotificationsUemoaItem
            v-for="notif in filteredNotifications"
            :key="notif.id"
            :notification="notif"
            @read="onRead"
            @dismiss="onDismiss"
          />
        </div>
      </template>
    </CommonTabs>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Check, Bell } from 'lucide-vue-next'
import CommonTabs from '@/shared/components/common/commonTabs.vue'
import NotificationsUemoaItem from '../components/NotificationsUemoaItem.vue'
import { NOTIFICATIONS_UEMOA_MOCK } from '../services/notifications-uemoa-constants'
import type { NotificationUemoa } from '../services/notifications-uemoa-type'

const notifications = ref<NotificationUemoa[]>(NOTIFICATIONS_UEMOA_MOCK.map((n) => ({ ...n })))
const activeTab = ref('toutes')

const unreadCount = computed(() => notifications.value.filter((n) => !n.is_read).length)

const tabs = computed(() => [
  { id: 'toutes', label: 'Toutes' },
  { id: 'non-lues', label: unreadCount.value > 0 ? 'Non lues' : 'Non lues' },
  { id: 'portefeuilles', label: 'Portefeuilles' },
  { id: 'transactions', label: 'Transactions' },
  { id: 'kyc', label: 'KYC' },
])

const filteredNotifications = computed(() => {
  switch (activeTab.value) {
    case 'non-lues':
      return notifications.value.filter((n) => !n.is_read)
    case 'portefeuilles':
      return notifications.value.filter((n) => n.category === 'portefeuille')
    case 'transactions':
      return notifications.value.filter((n) => n.category === 'transaction')
    case 'kyc':
      return notifications.value.filter((n) => n.category === 'kyc')
    default:
      return notifications.value
  }
})

function onRead(id: string) {
  const notif = notifications.value.find((n) => n.id === id)
  if (notif) notif.is_read = true
}

function onDismiss(id: string) {
  const idx = notifications.value.findIndex((n) => n.id === id)
  if (idx !== -1) notifications.value.splice(idx, 1)
}

function markAllRead() {
  notifications.value.forEach((n) => (n.is_read = true))
}
</script>
