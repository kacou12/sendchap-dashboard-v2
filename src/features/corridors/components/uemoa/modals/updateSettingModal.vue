<template>
  <CommonModal v-model:open="open" background-color="bg-white">
    <template #trigger>
      <button
        class="p-1.5 rounded-md hover:bg-neutral-100 transition-colors text-neutral-500 hover:text-neutral-700"
        title="Modifier le paramètre"
      >
        <Pencil class="w-4 h-4" />
      </button>
    </template>

    <template #title>
      <div class="flex items-center gap-2">
        <Settings class="w-4 h-4 text-primary" />
        <span>Modification du setting</span>
      </div>
    </template>

    <template #content>
      <div class="pb-4 space-y-4">
        <!-- Pays info -->
        <div class="flex items-center gap-2 text-sm font-medium text-foreground">
          <img
            v-if="setting.country.flag"
            :src="setting.country.flag"
            :alt="setting.country.iso_code"
            class="w-5 h-4 shadow-sm"
          />
          <span>{{ setting.country.name }}</span>
        </div>

        <!-- Frais -->
        <div class="grid grid-cols-2 gap-3">
          <div class="space-y-1.5">
            <label class="text-sm font-medium">Frais</label>
            <div class="relative">
              <input
                v-model.number="form.fees_percent"
                type="number"
                min="0"
                step="0.1"
                class="w-full h-10 px-3 pr-8 rounded-lg border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
              <span class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground"
                >%</span
              >
            </div>
          </div>
          <div class="space-y-1.5">
            <label class="text-sm font-medium">Frais internationaux</label>
            <div class="relative">
              <input
                v-model.number="form.international_fees_percent"
                type="number"
                min="0"
                step="0.1"
                class="w-full h-10 px-3 pr-8 rounded-lg border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
              <span class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground"
                >%</span
              >
            </div>
          </div>
        </div>

        <!-- Limites non-vérifié -->
        <div class="grid grid-cols-2 gap-3">
          <div class="space-y-1.5">
            <label class="text-sm font-medium">Limite quotidienne non-vérifié</label>
            <input
              v-model.number="form.daily_limit_unverified"
              type="number"
              min="0"
              class="w-full h-10 px-3 rounded-lg border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
          <div class="space-y-1.5">
            <label class="text-sm font-medium">Limite mois utilisateur non vérifié</label>
            <input
              v-model.number="form.monthly_limit_unverified"
              type="number"
              min="0"
              class="w-full h-10 px-3 rounded-lg border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
        </div>

        <!-- Limites vérifié -->
        <div class="grid grid-cols-2 gap-3">
          <div class="space-y-1.5">
            <label class="text-sm font-medium">Limite d'utilisateurs vérifiés par jour</label>
            <input
              v-model.number="form.daily_limit_verified"
              type="number"
              min="0"
              class="w-full h-10 px-3 rounded-lg border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
          <div class="space-y-1.5">
            <label class="text-sm font-medium">Limite mensuelle d'utilisateurs vérifiés</label>
            <input
              v-model.number="form.monthly_limit_verified"
              type="number"
              min="0"
              class="w-full h-10 px-3 rounded-lg border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
        </div>

        <!-- Cartes cadeaux toggle -->
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium">Disponibilité des cartes cadeaux</p>
          </div>
          <button
            type="button"
            class="relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none"
            :class="form.gift_cards_available ? 'bg-primary' : 'bg-neutral-300'"
            @click="form.gift_cards_available = !form.gift_cards_available"
          >
            <span
              class="inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform"
              :class="form.gift_cards_available ? 'translate-x-6' : 'translate-x-1'"
            />
          </button>
        </div>
      </div>
    </template>

    <template #footer>
      <div class="flex gap-2 py-5 w-full">
        <Button
          class="flex-1 text-sm rounded-lg font-medium"
          variant="outline"
          @click="open = false"
        >
          Annuler
        </Button>
        <Button
          class="flex-1 text-sm rounded-lg bg-primary font-normal"
          variant="default"
          :disabled="isPending"
          @click="submit"
        >
          <span v-if="isPending" class="flex items-center gap-2">
            <span
              class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"
            />
            Enregistrement...
          </span>
          <span v-else class="flex items-center gap-1.5">
            <Save class="w-4 h-4" />
            Valider
          </span>
        </Button>
      </div>
    </template>
  </CommonModal>
</template>

<script setup lang="ts">
import { reactive, ref, watch } from 'vue'
import { Pencil, Save, Settings } from 'lucide-vue-next'
import CommonModal from '@/shared/components/common/commonModal.vue'
import { Button } from '@/shared/components/ui/button'
import { useUpdateCountrySettingMutation } from '../../../composables/useCorridorsQueries'
import type { CountrySetting } from '../../../services/corridors-type'

const props = defineProps<{ setting: CountrySetting }>()

const open = ref(false)

const form = reactive({
  fees_percent: props.setting.fees_percent,
  international_fees_percent: props.setting.international_fees_percent,
  daily_limit_unverified: props.setting.daily_limit_unverified,
  monthly_limit_unverified: props.setting.monthly_limit_unverified,
  daily_limit_verified: props.setting.daily_limit_verified,
  monthly_limit_verified: props.setting.monthly_limit_verified,
  gift_cards_available: props.setting.gift_cards_available,
})

watch(open, (val) => {
  if (val) {
    form.fees_percent = props.setting.fees_percent
    form.international_fees_percent = props.setting.international_fees_percent
    form.daily_limit_unverified = props.setting.daily_limit_unverified
    form.monthly_limit_unverified = props.setting.monthly_limit_unverified
    form.daily_limit_verified = props.setting.daily_limit_verified
    form.monthly_limit_verified = props.setting.monthly_limit_verified
    form.gift_cards_available = props.setting.gift_cards_available
  }
})

const { mutateAsync, isPending } = useUpdateCountrySettingMutation()

async function submit() {
  await mutateAsync({ id: props.setting.id, data: { ...form } })
  open.value = false
}
</script>
