<template>
  <div class="mt-4">
    <div class="cardContainer">
      <h2 class="text-base font-semibold text-gray-900">Preferences de notifications</h2>
      <p class="text-sm text-muted-foreground mt-0.5">Choisissez comment recevoir vos notifications</p>

      <div class="h-px bg-neutral-70 my-5"></div>

      <!-- Channels -->
      <section class="mb-6">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Canaux de notification</p>
        <div class="space-y-0 divide-y divide-gray-100">
          <div class="flex items-center justify-between py-3">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-lg border border-gray-200 bg-white flex items-center justify-center">
                <Bell class="w-4 h-4 text-gray-500" />
              </div>
              <span class="text-sm font-medium text-gray-900">Notifications email</span>
            </div>
            <Switch v-model:checked="prefs.email_enabled" />
          </div>
          <div class="flex items-center justify-between py-3">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-lg border border-gray-200 bg-white flex items-center justify-center">
                <Smartphone class="w-4 h-4 text-gray-500" />
              </div>
              <span class="text-sm font-medium text-gray-900">Notifications SMS</span>
            </div>
            <Switch v-model:checked="prefs.sms_enabled" />
          </div>
        </div>
      </section>

      <!-- Alert types -->
      <section class="mb-6">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Types d'alertes</p>
        <div class="space-y-0 divide-y divide-gray-100">
          <div class="flex items-center justify-between py-3">
            <span class="text-sm font-medium text-gray-900">Alertes critiques (solde bas, AML)</span>
            <Switch v-model:checked="prefs.alert_critical" />
          </div>
          <div class="flex items-center justify-between py-3">
            <span class="text-sm font-medium text-gray-900">Alertes d'avertissement</span>
            <Switch v-model:checked="prefs.alert_warning" />
          </div>
        </div>
      </section>

      <!-- Automatic reports -->
      <section class="mb-6">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Rapports automatiques</p>
        <div class="space-y-0 divide-y divide-gray-100">
          <div class="flex items-center justify-between py-3">
            <span class="text-sm font-medium text-gray-900">Rapport quotidien</span>
            <Switch v-model:checked="prefs.report_daily" />
          </div>
          <div class="flex items-center justify-between py-3">
            <span class="text-sm font-medium text-gray-900">Rapport hebdomadaire</span>
            <Switch v-model:checked="prefs.report_weekly" />
          </div>
        </div>
      </section>

      <!-- Save -->
      <section class="flex justify-end">
        <button
          class="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
          @click="save"
        >
          <Save class="w-4 h-4" />
          Enregistrer
        </button>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { Bell, Smartphone, Save } from 'lucide-vue-next'
import { Switch } from '@/shared/components/ui/switch'
import { SETTINGS_NOTIFICATIONS_MOCK } from '../../services/settings-uemoa-constants'

const prefs = reactive({ ...SETTINGS_NOTIFICATIONS_MOCK })

function save() {
  // TODO: call update notifications API
  console.log('Save notifications', prefs)
}
</script>
