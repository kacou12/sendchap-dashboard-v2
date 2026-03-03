<template>
  <div class="cardContainer">
    <div class="flex items-center justify-between py-5">
      <article class="flex items-center gap-5">
        <!-- Pays -->
        <section class="flex items-center space-x-4">
          <div class="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
            <Globe class="w-6 h-6 text-primary" />
          </div>
          <div>
            <p class="text-sm text-muted-foreground">Pays sélectionné</p>
            <p class="font-semibold text-lg flex items-center space-x-2">
              <span>{{ countryFlag }}</span>
              <span>{{ countryName }}</span>
            </p>
          </div>
        </section>
        <!-- Sélecteur de pays -->
        <commonSelect
          v-model="selectedCountry"
          title="Changer de pays"
          :elements="countryOptions"
          defaultWidth="w-fit"
          borderColor="border-neutral-60"
        >
          <template #icon>
            <Globe class="w-4 h-4 text-muted-foreground" />
          </template>
        </commonSelect>
      </article>

      <!-- Stats + Dropdown -->
      <div class="flex items-center gap-4">
        <!-- Collectes actives -->
        <section class="flex items-center space-x-2 px-4 py-2 rounded-lg bg-emerald-500/10">
          <div class="flex flex-col items-center justify-center">
            <p class="text-lg font-bold text-emerald-500 leading-none">{{ collectesActives }}</p>
            <p class="text-xs text-muted-foreground">Collectes actives</p>
          </div>
        </section>

        <!-- Transferts actifs -->
        <section class="flex items-center space-x-2 px-4 py-2 rounded-lg bg-blue-500/10">
          <div class="flex flex-col items-center justify-center">
            <p class="text-lg font-bold text-blue-500 leading-none">{{ transfertsActifs }}</p>
            <p class="text-xs text-muted-foreground">Transferts actifs</p>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Globe, Layers, ArrowLeftRight } from 'lucide-vue-next'
import commonSelect from '@/shared/components/common/commonSelect.vue'

const selectedCountry = defineModel<string>({ default: 'SN' })

defineProps({
  collectesActives: {
    type: Number,
    default: 0,
  },
  transfertsActifs: {
    type: Number,
    default: 0,
  },
})

const countryOptions = [
  { name: 'Sénégal', value: 'SN' },
  { name: "Côte d'Ivoire", value: 'CI' },
  { name: 'Mali', value: 'ML' },
  { name: 'Burkina Faso', value: 'BF' },
  { name: 'Niger', value: 'NE' },
  { name: 'Togo', value: 'TG' },
  { name: 'Bénin', value: 'BJ' },
  { name: 'Cameroun', value: 'CM' },
  { name: 'Gabon', value: 'GA' },
  { name: 'Congo', value: 'CG' },
  { name: 'Tchad', value: 'TD' },
  { name: 'Centrafrique', value: 'CF' },
]

const countryMap: Record<string, { name: string; flag: string }> = {
  SN: { name: 'Sénégal', flag: '🇸🇳' },
  CI: { name: "Côte d'Ivoire", flag: '🇨🇮' },
  ML: { name: 'Mali', flag: '🇲🇱' },
  BF: { name: 'Burkina Faso', flag: '🇧🇫' },
  NE: { name: 'Niger', flag: '🇳🇪' },
  TG: { name: 'Togo', flag: '🇹🇬' },
  BJ: { name: 'Bénin', flag: '🇧🇯' },
  CM: { name: 'Cameroun', flag: '🇨🇲' },
  GA: { name: 'Gabon', flag: '🇬🇦' },
  CG: { name: 'Congo', flag: '🇨🇬' },
  TD: { name: 'Tchad', flag: '🇹🇩' },
  CF: { name: 'Centrafrique', flag: '🇨🇫' },
}

const countryName = computed(() => countryMap[selectedCountry.value]?.name ?? 'Sénégal')
const countryFlag = computed(() => countryMap[selectedCountry.value]?.flag ?? '🇸🇳')
</script>
