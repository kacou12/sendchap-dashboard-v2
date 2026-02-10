<template>
  <div class="rounded-2xl border border-neutral-70 bg-card p-6">
    <!-- Titre -->
    <h2 class="mb-6 text-lg font-semibold text-foreground">{{ title }}</h2>

    <!-- Chart -->
    <div class="h-80">
      <Bar :data="chartData" :options="chartOptions" />
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import { Bar } from 'vue-chartjs'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
  type ChartOptions,
} from 'chart.js'

// Enregistrer les composants Chart.js
ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale)

interface CorridorData {
  sourceCountry: string
  destinationCountry: string
  value: number
}

interface TopCorridorsCardProps {
  /**
   * Titre de la card
   */
  title?: string
  /**
   * Liste des corridors
   */
  corridors?: CorridorData[]
  /**
   * Couleur des barres
   */
  barColor?: string
}

const props = withDefaults(defineProps<TopCorridorsCardProps>(), {
  title: 'Top Corridors Europe → Afrique',
  barColor: '#6366f1', // indigo-500
  corridors: () => [
    { sourceCountry: 'FR', destinationCountry: 'SN', value: 2800000 },
    { sourceCountry: 'FR', destinationCountry: 'CI', value: 2100000 },
    { sourceCountry: 'BE', destinationCountry: 'ML', value: 1400000 },
    { sourceCountry: 'GB', destinationCountry: 'NG', value: 1200000 },
    { sourceCountry: 'CH', destinationCountry: 'GH', value: 900000 },
    { sourceCountry: 'DE', destinationCountry: 'CM', value: 700000 },
  ],
})

// Préparer les données pour le chart
const chartData = computed(() => {
  return {
    labels: props.corridors.map((c) => `${c.sourceCountry} → ${c.destinationCountry}`),
    datasets: [
      {
        data: props.corridors.map((c) => c.value),
        backgroundColor: props.barColor,
        borderRadius: 4,
        barThickness: 24,
      },
    ],
  }
})

// Options du chart
const chartOptions = computed<ChartOptions<'bar'>>(() => {
  return {
    indexAxis: 'y' as const, // Barres horizontales
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context: any) => {
            const value = context.parsed.x
            if (value >= 1000000) {
              return `€${(value / 1000000).toFixed(1)}M`
            } else if (value >= 1000) {
              return `€${(value / 1000).toFixed(0)}K`
            }
            return `€${value}`
          },
        },
      },
    },
    scales: {
      x: {
        beginAtZero: true,
        grid: {
          display: false,
        },

        ticks: {
          callback: (value: number | string) => {
            if (typeof value === 'number' && value >= 1000000) {
              return `€${(value / 1000000).toFixed(1)}M`
            } else if (typeof value === 'number' && value >= 1000) {
              return `€${(value / 1000).toFixed(0)}K`
            }
            return `€${value}`
          },
          color: '#9ca3af', // text-muted-foreground
          font: {
            size: 11,
          },
        },
      },
      y: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#6b7280', // text-muted-foreground
          font: {
            size: 12,
          },
        },
      },
    },
  }
})
</script>
