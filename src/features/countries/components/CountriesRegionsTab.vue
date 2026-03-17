<template>
  <section class="max-w-6xl mx-auto space-y-6 pt-4 pb-10">
    <p class="text-center text-sm text-muted-foreground">
      Choisissez le tableau de bord correspondant a votre zone d'activite pour acceder aux outils de
      gestion adaptes.
    </p>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <CountriesRegionCard
        v-for="region in REGIONS_CONFIG"
        :key="region.value"
        :label="region.label"
        :subtitle="REGION_CARD_META[region.value].subtitle"
        :subtitle-class="REGION_CARD_META[region.value].subtitleClass"
        :description="REGION_CARD_META[region.value].description"
        :flags="REGION_CARD_META[region.value].flags"
        :features="REGION_CARD_META[region.value].features"
        :icon-bg="REGION_CARD_META[region.value].iconBg"
        :bullet-class="REGION_CARD_META[region.value].bulletClass"
        @click="$emit('select-region', region.value)"
      >
        <template #icon>
          <component
            :is="REGION_CARD_META[region.value].icon"
            :size="20"
            :class="REGION_CARD_META[region.value].iconClass"
          />
        </template>
      </CountriesRegionCard>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Euro, Smartphone, DollarSign } from 'lucide-vue-next'
import CountriesRegionCard from './CountriesRegionCard.vue'
import { REGIONS_CONFIG } from '@/core/config/region/regions.config'
import type { Region } from '@/core/config/region/region.types'

defineEmits<{ 'select-region': [region: Region] }>()

const REGION_CARD_META: Record<
  Region,
  {
    icon: object
    iconBg: string
    iconClass: string
    subtitle: string
    subtitleClass: string
    description: string
    flags: string[]
    features: string[]
    bulletClass: string
  }
> = {
  europe: {
    icon: Euro,
    iconBg: 'bg-violet-100',
    iconClass: 'text-violet-600',
    subtitle: 'Transferts Europe vers Afrique',
    subtitleClass: 'text-violet-600',
    description: "Gestion des transferts d'argent depuis l'Europe vers les pays africains",
    flags: ['🇫🇷', '🇩🇪', '🇬🇧', '🇧🇪', '🇮🇹', '🇪🇸'],
    features: [
      'Corridors Europe-Afrique',
      'Multi-devises (EUR, GBP, CHF)',
      'Partenaires bancaires europeens',
      'Conformite SEPA & PSD2',
    ],
    bulletClass: 'text-violet-600',
  },
  uemoa: {
    icon: Smartphone,
    iconBg: 'bg-teal-100',
    iconClass: 'text-teal-600',
    subtitle: 'Transferts Inter-reseaux UEMOA',
    subtitleClass: 'text-teal-600',
    description: 'Gestion des transferts entre pays de la zone UEMOA via reseaux mobiles',
    flags: ['🇸🇳', '🇨🇮', '🇲🇱', '🇧🇫', '🇳🇪', '🇹🇬', '🇧🇯'],
    features: [
      'Transferts inter-reseaux',
      'Mobile Money (Orange, MTN, Wave)',
      'Zone UEMOA unifiee',
      'Transactions instantanees',
    ],
    bulletClass: 'text-teal-600',
  },
  cemac: {
    icon: Smartphone,
    iconBg: 'bg-green-100',
    iconClass: 'text-green-600',
    subtitle: 'Transferts Inter-reseaux CEMAC',
    subtitleClass: 'text-green-600',
    description: 'Gestion des transferts entre pays de la zone CEMAC via reseaux mobiles',
    flags: ['🇨🇲', '🇬🇦', '🇨🇬', '🇹🇩', '🇨🇫'],
    features: [
      'Transferts inter-reseaux',
      'Mobile Money (MTN, Orange, Airtel)',
      'Zone CEMAC unifiee',
      'Transactions instantanees',
    ],
    bulletClass: 'text-green-600',
  },
  canada: {
    icon: DollarSign,
    iconBg: 'bg-rose-100',
    iconClass: 'text-rose-600',
    subtitle: 'Transferts Canada vers Afrique',
    subtitleClass: 'text-rose-600',
    description: "Gestion des transferts d'argent depuis le Canada vers les pays africains",
    flags: ['🇨🇦', '🇸🇳', '🇨🇮', '🇲🇱', '🇳🇪', '🇭🇹'],
    features: [
      'Corridors Canada-Afrique',
      'Multi-devises (CAD, USD)',
      'Partenaires bancaires canadiens',
      'Conformite FINTRAC',
    ],
    bulletClass: 'text-rose-600',
  },
}
</script>
