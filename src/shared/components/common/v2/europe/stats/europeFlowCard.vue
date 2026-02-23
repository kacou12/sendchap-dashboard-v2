<template>
  <div class="rounded-2xl border shadow-sm bg-card p-6">
    <!-- Header -->
    <div class="mb-6 flex items-start justify-between">
      <div class="flex items-start gap-3">
        <div
          class="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-90 text-xl text-indigo-50"
        >
          {{ icon }}
        </div>
        <div>
          <h2 class="text-lg font-semibold text-foreground">{{ title }}</h2>
          <p class="text-sm text-muted-foreground">{{ subtitle }}</p>
        </div>
      </div>
      <div class="text-right">
        <div class="text-clamp-sm font-semibold text-foreground">{{ totalAmount }}</div>
        <div class="text-xs text-muted-foreground">{{ totalTransactions }}</div>
      </div>
    </div>

    <!-- Liste des pays -->
    <div class="space-y-6">
      <EuropeCountryItem
        v-for="(country, index) in countries"
        :key="index"
        :flag="country.flag"
        :country="country.country"
        :currency="country.currency"
        :amount="country.amount"
        :transactions="country.transactions"
        :variation="country.variation"
        :progress-percentage="country.progressPercentage"
      />
    </div>

    <!-- Répartition par devise -->
    <div class="mt-8">
      <h3 class="mb-4 text-xs font-medium uppercase tracking-wide text-muted-foreground">
        Répartition par devise
      </h3>
      <div class="grid grid-cols-3 gap-4">
        <EuropeCurrencyCard
          v-for="(currencyItem, index) in currencies"
          :key="index"
          :amount="currencyItem.amount"
          :currency="currencyItem.currency"
          :variant="currencyItem.variant"
        />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import EuropeCountryItem from './EuropeCountryItem.vue'
import EuropeCurrencyCard from './EuropeCurrencyCard.vue'

interface CountryData {
  flag: string
  country: string
  currency: string
  amount: string
  transactions: string
  variation: number
  progressPercentage: number
}

interface CurrencyData {
  amount: string
  currency: string
  variant: 'eur' | 'gbp' | 'chf'
}

interface EuropeFlowCardProps {
  /**
   * Titre de la section
   */
  title?: string
  /**
   * Sous-titre de la section
   */
  subtitle?: string
  /**
   * Montant total
   */
  totalAmount?: string
  /**
   * Nombre total de transactions
   */
  totalTransactions?: string
  /**
   * Icône du titre (emoji)
   */
  icon?: string
  /**
   * Liste des pays
   */
  countries?: CountryData[]
  /**
   * Liste des devises pour la répartition
   */
  currencies?: CurrencyData[]
}

const props = withDefaults(defineProps<EuropeFlowCardProps>(), {
  title: 'Flux Collectés en Europe',
  subtitle: 'Répartition par pays source',
  totalAmount: '12.40M',
  totalTransactions: '43 540 transactions',
  icon: '€',
  countries: () => [
    {
      flag: '🇫🇷',
      country: 'France',
      currency: 'EUR',
      amount: '€5.24M',
      transactions: '18 420 tx',
      variation: 14.2,
      progressPercentage: 42,
    },
    {
      flag: '🇩🇪',
      country: 'Allemagne',
      currency: 'EUR',
      amount: '€2.18M',
      transactions: '7 650 tx',
      variation: 9.5,
      progressPercentage: 18,
    },
    {
      flag: '🇬🇧',
      country: 'Royaume-Uni',
      currency: 'GBP',
      amount: '£1.95M',
      transactions: '6 840 tx',
      variation: 18.3,
      progressPercentage: 16,
    },
    {
      flag: '🇧🇪',
      country: 'Belgique',
      currency: 'EUR',
      amount: '€1.42M',
      transactions: '4 980 tx',
      variation: 1.8,
      progressPercentage: 11,
    },
    {
      flag: '🇨🇭',
      country: 'Suisse',
      currency: 'CHF',
      amount: 'CHF 0.89M',
      transactions: '3 120 tx',
      variation: 7.2,
      progressPercentage: 7,
    },
    {
      flag: '🇮🇹',
      country: 'Italie',
      currency: 'EUR',
      amount: '€0.72M',
      transactions: '2 530 tx',
      variation: 5.1,
      progressPercentage: 6,
    },
  ],
  currencies: () => [
    {
      amount: '10.45M',
      currency: 'EUR (84%)',
      variant: 'eur' as const,
    },
    {
      amount: '1.65M',
      currency: 'GBP (13%)',
      variant: 'gbp' as const,
    },
    {
      amount: '0.89M',
      currency: 'CHF (3%)',
      variant: 'chf' as const,
    },
  ],
})
</script>
