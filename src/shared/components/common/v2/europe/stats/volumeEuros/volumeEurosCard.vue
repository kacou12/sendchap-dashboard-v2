<template>
  <div class="rounded-2xl border border-neutral-70 bg-card p-6">
    <!-- Header avec titre et tabs -->
    <div class="mb-6 flex items-start justify-between">
      <div class="flex items-start gap-3">
        <div
          class="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-90 text-xl text-indigo-50"
        >
          €
        </div>
        <div>
          <h2 class="text-lg font-semibold text-foreground">{{ title }}</h2>
          <p class="text-sm text-muted-foreground">{{ subtitle }}</p>
        </div>
      </div>

      <!-- Tabs de période - VERSION TEMPORAIRE -->
      <!-- <div class="flex gap-1 rounded-lg bg-neutral-80 p-1">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          @click="selectedPeriod = tab.id"
          :class="[
            'rounded-md px-3 py-1.5 text-sm font-medium transition-all',
            selectedPeriod === tab.id
              ? 'bg-primary text-white shadow-sm'
              : 'text-muted-foreground hover:text-foreground',
          ]"
        >
          {{ tab.label }}
        </button>
      </div> -->

      <!-- VERSION AVEC COMMONTABS (à décommenter après modification du CommonTabs) -->
      <CommonTabs v-model:activeTab="selectedPeriod" :tabs="tabs" />
    </div>

    <!-- Contenu réactif selon la période sélectionnée -->
    <VolumeEurosContent :selected-period="selectedPeriod" />
  </div>
</template>

<script setup lang="ts">
import CommonTabs from '@/shared/components/common/commonTabs.vue'
import { ref } from 'vue'
import VolumeEurosContent from './volumeEurosContent.vue'

// Import du CommonTabs (à adapter selon votre structure)
// import CommonTabs from '@/components/CommonTabs.vue'

interface Tab {
  id: string
  label: string
}

interface VolumeEurosCardProps {
  /**
   * Titre de la card
   */
  title?: string
  /**
   * Sous-titre
   */
  subtitle?: string
}

const props = withDefaults(defineProps<VolumeEurosCardProps>(), {
  title: 'Volume Euros Collectés',
  subtitle: 'Total des fonds collectés en Europe',
})

const tabs = ref<Tab[]>([
  { id: '7', label: '7j' },
  { id: '15', label: '15j' },
  { id: '30', label: '30j' },
])

// Période sélectionnée (par défaut 15j)
const selectedPeriod = ref('15')

// Pour utiliser CommonTabs, vous devrez modifier légèrement CommonTabs.vue
// pour émettre l'activeTab quand il change. Ajoutez ceci dans CommonTabs.vue :
//
// const emit = defineEmits(['update:activeTab'])
//
// const switchTab = (id: string, index: number) => {
//   activeTab.value = id
//   updateIndicator(index)
//   emit('update:activeTab', id)  // <-- Ajouter cette ligne
// }
</script>
