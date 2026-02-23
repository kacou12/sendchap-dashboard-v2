<template>
  <div class="rounded-2xl border shadow-sm bg-card p-6">
    <!-- Header -->
    <div class="mb-6 flex items-start justify-between">
      <div class="flex items-start gap-3">
        <div
          class="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-90 text-xl text-teal-40"
        >
          💸
        </div>
        <div>
          <h2 class="text-lg font-semibold text-foreground">{{ title }}</h2>
          <p class="text-sm text-muted-foreground">{{ subtitle }}</p>
        </div>
      </div>
      <div class="text-right">
        <div class="text-clamp-sm font-semibold text-foreground">{{ totalAmount }}</div>
        <div class="text-xs text-muted-foreground">{{ equivalentText }}</div>
      </div>
    </div>

    <!-- Tabs Component - À décommenter quand CommonTabs est disponible -->
    <CommonTabs v-model:activeTab="currentTab" :tabs="tabs">
      <template #zone>
        <div class="mt-6 space-y-4">
          <AfricaZoneSection
            v-for="(zone, index) in zonesData"
            :key="index"
            :zone-name="zone.zoneName"
            :zone-code="zone.zoneCode"
            :currency-code="zone.currencyCode"
            :total-amount="zone.totalAmount"
            :variation="zone.variation"
            :progress-percentage="zone.progressPercentage"
            :countries="zone.countries"
          />
        </div>
      </template>

      <template #devise>
        <div class="mt-6">
          <div class="divide-y divide-neutral-70">
            <AfricaCurrencyItem
              v-for="(currency, index) in currenciesData"
              :key="index"
              :currency-code="currency.currencyCode"
              :currency-name="currency.currencyName"
              :zone="currency.zone"
              :amount="currency.amount"
              :variation="currency.variation"
              :progress-percentage="currency.progressPercentage"
            />
          </div>

          <div class="mt-6">
            <h3 class="mb-4 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Répartition franc CFA
            </h3>
            <div class="grid grid-cols-2 gap-4">
              <AfricaCFASummaryCard
                v-for="(summary, index) in cfaSummary"
                :key="index"
                :amount="summary.amount"
                :description="summary.description"
                :detail="summary.detail"
                :variant="summary.variant"
              />
            </div>
          </div>
        </div>
      </template>
    </CommonTabs>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import AfricaZoneSection from './africaZoneSection.vue'
import AfricaCurrencyItem from './africaCurrencyItem.vue'
import AfricaCFASummaryCard from './africaCFASummaryCard.vue'
import CommonTabs from '@/shared/components/common/commonTabs.vue'

// Import du CommonTabs (à adapter selon votre structure de projet)
// import CommonTabs from '@/components/CommonTabs.vue'

interface Tab {
  id: string
  label: string
}

interface AfricaReverseFlowCardProps {
  /**
   * Titre principal
   */
  title?: string
  /**
   * Sous-titre
   */
  subtitle?: string
  /**
   * Montant total
   */
  totalAmount?: string
  /**
   * Texte de l'équivalent
   */
  equivalentText?: string
}

const props = withDefaults(defineProps<AfricaReverseFlowCardProps>(), {
  title: 'Flux Reverses en Afrique',
  subtitle: 'Répartition par devise et zone',
  totalAmount: '12.40M',
  equivalentText: 'Équivalent EUR',
})

const tabs = ref<Tab[]>([
  { id: 'zone', label: 'Par Zone' },
  { id: 'devise', label: 'Par Devise' },
])

const currentTab = ref('zone')

// Données pour la vue "Par Zone"
const zonesData = [
  {
    zoneName: "Afrique de l'Ouest",
    zoneCode: 'UEMOA',
    currencyCode: 'XOF',
    totalAmount: '7.40M EUR',
    variation: 15.8,
    progressPercentage: 60,
    countries: [
      { flag: '🇸🇳', name: 'Sénégal', amount: '2.80M', percentage: '38%' },
      { flag: '🇨🇮', name: "Côte d'Ivoire", amount: '1.90M', percentage: '26%' },
      { flag: '🇲🇱', name: 'Mali', amount: '1.40M', percentage: '19%' },
      { flag: '🇧🇫', name: 'Burkina Faso', amount: '0.85M', percentage: '11%' },
      { flag: '🇧🇯', name: 'Bénin', amount: '0.45M', percentage: '6%' },
    ],
  },
  {
    zoneName: 'Afrique Centrale',
    zoneCode: 'CEMAC',
    currencyCode: 'XAF',
    totalAmount: '2.50M EUR',
    variation: 12.3,
    progressPercentage: 20,
    countries: [
      { flag: '🇨🇲', name: 'Cameroun', amount: '1.50M', percentage: '60%' },
      { flag: '🇬🇦', name: 'Gabon', amount: '0.52M', percentage: '21%' },
      { flag: '🇨🇬', name: 'Congo', amount: '0.32M', percentage: '13%' },
      { flag: '🇹🇩', name: 'Tchad', amount: '0.16M', percentage: '6%' },
    ],
  },
  {
    zoneName: 'Autres pays africains',
    zoneCode: 'Multi',
    currencyCode: 'Multi',
    totalAmount: '2.50M EUR',
    variation: 18.7,
    progressPercentage: 20,
    countries: [
      { flag: '🇬🇭', name: 'Ghana', amount: '0.68M', percentage: '27%' },
      { flag: '🇳🇬', name: 'Nigeria', amount: '0.75M', percentage: '30%' },
      { flag: '🇲🇦', name: 'Maroc', amount: '0.65M', percentage: '26%' },
      { flag: '🇰🇪', name: 'Kenya', amount: '0.42M', percentage: '17%' },
    ],
  },
]

// Données pour la vue "Par Devise"
const currenciesData = [
  {
    currencyCode: 'XOF',
    currencyName: 'Franc CFA BCEAO',
    zone: 'UEMOA',
    amount: '7.40M EUR',
    variation: 15.8,
    progressPercentage: 60,
  },
  {
    currencyCode: 'XAF',
    currencyName: 'Franc CFA BEAC',
    zone: 'CEMAC',
    amount: '2.50M EUR',
    variation: 12.3,
    progressPercentage: 20,
  },
  {
    currencyCode: 'GHS',
    currencyName: 'Cedi ghanéen',
    zone: 'Ghana',
    amount: '0.68M EUR',
    variation: 22.1,
    progressPercentage: 5,
  },
  {
    currencyCode: 'NGN',
    currencyName: 'Naira nigérien',
    zone: 'Nigeria',
    amount: '0.75M EUR',
    variation: 18.5,
    progressPercentage: 6,
  },
  {
    currencyCode: 'MAD',
    currencyName: 'Dirham marocain',
    zone: 'Maghreb',
    amount: '0.65M EUR',
    variation: 8.2,
    progressPercentage: 5,
  },
  {
    currencyCode: 'KES',
    currencyName: 'Shilling kenyan',
    zone: 'Afrique Est',
    amount: '0.42M EUR',
    variation: 25.3,
    progressPercentage: 4,
  },
]

// Données pour les cards CFA
const cfaSummary = [
  {
    amount: '7.40M EUR',
    description: 'XOF - Zone UEMOA',
    detail: '4.85 Mrd XOF',
    variant: 'uemoa' as const,
  },
  {
    amount: '2.50M EUR',
    description: 'XAF - Zone CEMAC',
    detail: '1.64 Mrd XAF',
    variant: 'cemac' as const,
  },
]
</script>
