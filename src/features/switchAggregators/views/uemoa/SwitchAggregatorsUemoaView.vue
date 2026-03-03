<template>
  <div class="containerMax p-6 space-y-6">
    <!-- Header -->
    <div>
      <h1 class="text-3xl font-bold text-foreground">Configuration Agrégateurs</h1>
      <p class="text-muted-foreground mt-1">
        Paramétrage du routage des flux par pays et opérateur
      </p>
    </div>

    <!-- Sélecteur de pays + statistiques -->
    <PaysUemoaSelector
      v-model="selectedCountry"
      :collectes-actives="stats.collectes"
      :transferts-actifs="stats.transferts"
    />

    <!-- Routage des opérateurs -->
    <RoutageUemoaOperateurs
      v-model="operatorsConfig"
      :country-name="currentCountryName"
      @save="handleSave"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import PaysUemoaSelector from '../../components/uemoa/PaysUemoaSelector.vue'
import RoutageUemoaOperateurs from '../../components/uemoa/RoutageUemoaOperateurs.vue'
import { useSaveCountryAggregatorsMutation } from '../../composables/useSwitchAggregatorsUemoaQueries'
import { getCountryAggregators } from '../../services/switch-aggregators-service'
import type { OperatorConfig } from '../../types'

const selectedCountry = ref('SN')

const operatorsConfig = ref<OperatorConfig[]>([
  {
    id: '1',
    name: 'Orange Money',
    color: '#FF6900',
    collecteActive: true,
    collecteAvailable: true,
    collecteAggregator: 'cinetpay',
    transfertActive: true,
    transfertAvailable: true,
    transfertAggregator: 'payswitch',
  },
  {
    id: '2',
    name: 'Wave',
    color: '#00A6FF',
    collecteActive: true,
    collecteAvailable: true,
    collecteAggregator: 'hub2',
    transfertActive: true,
    transfertAvailable: true,
    transfertAggregator: 'hub2',
  },
  {
    id: '3',
    name: 'Free Money',
    color: '#E31E24',
    collecteActive: true,
    collecteAvailable: true,
    collecteAggregator: 'payswitch',
    transfertActive: false,
    transfertAvailable: true,
    transfertAggregator: 'payswitch',
  },
  {
    id: '4',
    name: 'E-Money',
    color: '#00BC7D',
    collecteActive: false,
    collecteAvailable: false,
    collecteAggregator: 'cinetpay',
    transfertActive: true,
    transfertAvailable: true,
    transfertAggregator: 'cinetpay',
  },
])

const countryNames: Record<string, string> = {
  SN: 'Sénégal',
  CI: "Côte d'Ivoire",
  ML: 'Mali',
  BF: 'Burkina Faso',
  NE: 'Niger',
  TG: 'Togo',
  BJ: 'Bénin',
  CM: 'Cameroun',
  GA: 'Gabon',
  CG: 'Congo',
  TD: 'Tchad',
  CF: 'Centrafrique',
}

const currentCountryName = computed(() => countryNames[selectedCountry.value] ?? 'Sénégal')

const stats = computed(() => ({
  collectes: operatorsConfig.value.filter((op) => op.collecteActive).length,
  transferts: operatorsConfig.value.filter((op) => op.transfertActive).length,
}))

const { mutate: saveConfig } = useSaveCountryAggregatorsMutation()

function handleSave() {
  saveConfig({
    countryCode: selectedCountry.value,
    operators: operatorsConfig.value,
  })
}

watch(selectedCountry, async (newCountry) => {
  // TODO: charger la config réelle depuis l'API quand disponible
  try {
    const data = await getCountryAggregators(newCountry)
    if (data?.operators) {
      operatorsConfig.value = data.operators
    }
  } catch {
    // silencieux — la config par défaut reste affichée
  }
})
</script>
