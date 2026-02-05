<template>
  <FadeSlideAnimation>
    <!-- <div class=" rounded-xl shadow 0 font-worksans ">
            <div class="animate-pulse bg-gray-200  h-[350px] rounded-xl"></div>
        </div> -->

    <div v-if="isLoadingData" class="rounded-xl shadow 0 font-worksans">
      <div class="animate-pulse bg-gray-200 h-[350px] rounded-xl"></div>
    </div>

    <div
      v-else
      class="bg-white p-6 rounded-lg shadow border border-neutral-70 flex flex-col justify-between gap-6"
    >
      <section class="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h2 class="font-bold font-merriweathersans text-sm lg:text-xl">
          Trafic des utilisateurs par réseau
        </h2>
        <div>
          <CommonButton type="outline" title="Voir le rapport"></CommonButton>
        </div>
      </section>

      <section v-if="data.length > 0">
        <SwitchAgregatorBar :chart-data-bloc="transformedData"></SwitchAgregatorBar>
      </section>
      <div v-else class="h-[240px] flex justify-center items-center">
        <p class="text-neutral-40">Aucune donnée a afficher pour cette periode</p>
      </div>
    </div>
  </FadeSlideAnimation>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'
import CommonButton from '../buttons/commonButton.vue'
import SwitchAgregatorBar from './SwitchAgregatorBar.vue'

import { computed } from 'vue'

import { storeToRefs } from 'pinia'
import type { MonthlyChart } from '@/features/dashboard/services/dashboard-alpha-type'
import { useLoaderStore } from '@/shared/stores/useLoaderStore'
import { normalizeData } from '@/shared/helpers/common.helpers'
import FadeSlideAnimation from '../animations/fadeSlideAnimation.vue'

const { data } = defineProps({
  data: {
    type: Object as PropType<MonthlyChart[]>,
    required: true,
  },
})

// Type pour dataByType
type DataByType = {
  [K in keyof typeof typeLabels]: number[]
}

const { isLoading, isLoadingSkeleton } = storeToRefs(useLoaderStore())

const isLoadingData = computed(() => {
  return isLoading.value || isLoadingSkeleton.value
})

// Mapping des types de transactions
const typeLabels = {
  giftcard: 'Achat de carte cadeau',
  transfer: "Transfert d'argent",
  // 'award': 'Award',
  collect: 'Collecte',
}

// Fonction pour attribuer des couleurs aux types de transactions
const getColorForType = (type: string): string => {
  switch (type) {
    case 'giftcard':
      return '#B39DDB' // vert clair
    case 'transfer':
      return '#4CAF50' // vert foncé
    // case 'award': return '#81D4FA'  // bleu clair
    case 'collect':
      return '#C8E6C9' // violet clair
    default:
      return '#E0E0E0' // gris neutre
  }
}

// Transformer les données brutes
const transformedData = computed(() => {
  // 1. Transformer les données MonthlyChart en format compatible
  const currentDate = new Date()
  const startDate = new Date(currentDate)
  startDate.setMonth(startDate.getMonth() - 11)
  startDate.setDate(1)
  startDate.setHours(0, 0, 0, 0)

  // Créer un tableau de dates pour les 12 derniers mois
  const monthDates: Date[] = []
  for (let i = 0; i < 12; i++) {
    const date = new Date(startDate)
    date.setMonth(startDate.getMonth() + i)
    monthDates.push(date)
  }

  // 2. Transformer data en format attendu
  const transformedDataArray = data.map((item, index) => {
    // Le month 1 correspond au mois le plus ancien (index 0)
    // Le month 12 correspond au mois le plus récent (index 11)
    const monthDate = monthDates[item.month - 1] || monthDates[0]

    return {
      date: monthDate,
      month: item.month,
      collect: item.collect,
      transfer: item.transfer,
      giftcard: item.giftcard,
    }
  })

  // 3. Créer les labels des mois
  const monthLabels = monthDates.map((date) => date.toLocaleString('default', { month: 'short' }))

  // 4. Préparer les données par type
  const dataByType = {
    collect: transformedDataArray.map((item) => item.collect),
    transfer: transformedDataArray.map((item) => item.transfer),
    giftcard: transformedDataArray.map((item) => item.giftcard),
  }

  // 5. Construire le dataset final
  const datasets = Object.entries(dataByType)
    .filter(([_, values]) => values.some((count) => count > 0))
    .map(([type, values], index) => ({
      label:
        normalizeData(values).scaleFactor >= 1000
          ? `${typeLabels[type as keyof typeof typeLabels]} (${normalizeData(values).scaleFactor === 1000 ? 'milliers' : 'millions'})`
          : typeLabels[type as keyof typeof typeLabels],
      data: normalizeData(values).normalizedData,
      backgroundColor: getColorForType(type),
      pointStyle: 'circle',
      barPercentage: 0.4,
      base: index === 0 ? undefined : 0,
      borderRadius: {
        topLeft: 8,
        topRight: 8,
      },
    }))

  return {
    labels: monthLabels,
    datasets: datasets,
  }
})

// Exemple d'utilisation dans un composant Vue
</script>

<style scoped></style>
