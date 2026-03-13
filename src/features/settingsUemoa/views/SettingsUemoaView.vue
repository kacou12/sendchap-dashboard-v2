<template>
  <div class="px-4 bg-white">
    <!-- Header -->
    <header class="mb-6 space-y-1">
      <h1 class="text-md xl:text-xl font-bold font-merriweathersans leading-6 text-black">
        Parametres
      </h1>
      <p class="text-neutral-30 text-sm font-normal">Configuration de votre compte et preferences</p>
    </header>

    <!-- Tabs navigation -->
    <CommonTabs
      mode="full-color"
      :full-width="false"
      align="left"
      v-model:activeTab="activeTab"
      :tabs="tabs"
    >
      <!-- Tab icons -->
      <template #icon-profil>
        <User class="w-4 h-4" />
      </template>
      <template #icon-securite>
        <Lock class="w-4 h-4" />
      </template>
      <template #icon-notifications>
        <Bell class="w-4 h-4" />
      </template>
      <template #icon-region>
        <Globe class="w-4 h-4" />
      </template>
      <template #icon-utilisateurs>
        <Users class="w-4 h-4" />
      </template>
      <template #icon-permissions>
        <ShieldCheck class="w-4 h-4" />
      </template>

      <!-- Tab contents -->
      <template #profil>
        <SettingsProfileTab />
      </template>

      <template #securite>
        <SettingsSecurityTab />
      </template>

      <template #notifications>
        <SettingsNotificationsTab />
      </template>

      <template #region>
        <SettingsRegionTab />
      </template>

      <template #utilisateurs>
        <SettingsUsersTab />
      </template>

      <template #permissions>
        <SettingsPermissionsTab />
      </template>
    </CommonTabs>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { User, Lock, Bell, Globe, Users, ShieldCheck } from 'lucide-vue-next'
import type { Tab } from '@/core/interfaces/global.interface'
import CommonTabs from '@/shared/components/common/commonTabs.vue'
import SettingsProfileTab from '../components/tabs/SettingsProfileTab.vue'
import SettingsSecurityTab from '../components/tabs/SettingsSecurityTab.vue'
import SettingsNotificationsTab from '../components/tabs/SettingsNotificationsTab.vue'
import SettingsRegionTab from '../components/tabs/SettingsRegionTab.vue'
import SettingsUsersTab from '../components/tabs/SettingsUsersTab.vue'
import SettingsPermissionsTab from '../components/tabs/SettingsPermissionsTab.vue'

const tabs: Tab[] = [
  { id: 'profil', label: 'Profil' },
  { id: 'securite', label: 'Securite' },
  { id: 'notifications', label: 'Notifications' },
  { id: 'region', label: 'Region' },
  { id: 'utilisateurs', label: 'Utilisateurs' },
  { id: 'permissions', label: 'Permissions' },
]

const activeTab = ref<string | null>('profil')
</script>
