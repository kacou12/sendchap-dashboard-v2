<template>
  <div class="mt-4">
    <div class="cardContainer">
      <h2 class="text-base font-semibold text-gray-900">Configuration regionale</h2>
      <p class="text-sm text-muted-foreground mt-0.5">Parametres specifiques a la zone UEMOA</p>

      <div class="h-px bg-neutral-70 my-5"></div>

      <!-- UEMOA zone banner -->
      <section class="flex items-start gap-3 p-4 rounded-xl border border-primary/20 bg-primary/5 mb-6">
        <Globe class="w-5 h-5 text-primary mt-0.5 shrink-0" />
        <div>
          <p class="text-sm font-semibold text-primary">Zone UEMOA</p>
          <p class="text-xs text-primary/70 mt-0.5">
            Vous gerez actuellement les operations pour 8 pays de la zone UEMOA
          </p>
        </div>
      </section>

      <!-- Form -->
      <section class="space-y-5 max-w-sm">
        <!-- Default currency -->
        <div class="space-y-1.5">
          <label class="text-sm font-medium text-gray-700">Devise par defaut</label>
          <CommonSelect
            v-model="form.default_currency"
            title="Devise"
            default-width="w-full"
            border-color="border-neutral-60"
            :elements="CURRENCY_OPTIONS"
          />
        </div>

        <!-- Language -->
        <div class="space-y-1.5">
          <label class="text-sm font-medium text-gray-700">Langue</label>
          <CommonSelect
            v-model="form.language"
            title="Langue"
            default-width="w-full"
            border-color="border-neutral-60"
            :elements="LANGUAGE_OPTIONS"
          />
        </div>

        <!-- Timezone -->
        <div class="space-y-1.5">
          <label class="text-sm font-medium text-gray-700">Fuseau horaire</label>
          <CommonSelect
            v-model="form.timezone"
            title="Fuseau horaire"
            default-width="w-full"
            border-color="border-neutral-60"
            :elements="TIMEZONE_OPTIONS"
          />
        </div>
      </section>

      <!-- Save -->
      <section class="flex justify-end mt-6">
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
import { Globe, Save } from 'lucide-vue-next'
import CommonSelect from '@/shared/components/common/commonSelect.vue'
import {
  SETTINGS_REGION_MOCK,
  CURRENCY_OPTIONS,
  LANGUAGE_OPTIONS,
  TIMEZONE_OPTIONS,
} from '../../services/settings-uemoa-constants'

const form = reactive({ ...SETTINGS_REGION_MOCK })

function save() {
  // TODO: call update region API
  console.log('Save region', form)
}
</script>
