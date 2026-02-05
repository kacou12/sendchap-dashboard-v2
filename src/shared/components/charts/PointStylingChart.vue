<template>
  <div class="px-4 bg-white">
    <header class="mb-6">
      <h1 class="text-xl font-bold text-black mb-2">Évolution des bénéfices mensuels</h1>
      <p class="text-gray-600 text-sm">Bénéfices de janvier à decembre 2025</p>
    </header>

    <div class="w-full h-[400px] md:h-[500px]">
      <canvas ref="chartCanvas"></canvas>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed, watch, type PropType } from 'vue'
import {
  Chart,
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Title,
  Tooltip,
  Legend,
  Filler,
  type ChartConfiguration,
} from 'chart.js'

const { chartData } = defineProps({
  chartData: {
    type: Array as PropType<{ name: string; totalBenefit: number; year: number }[]>,
    required: true,
    default: () => [],
  },
})

// Enregistrer les composants Chart.js
Chart.register(
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Title,
  Tooltip,
  Legend,
  Filler,
)

const chartCanvas = ref<HTMLCanvasElement | null>(null)
let chartInstance: Chart | null = null

const labels = computed(() => chartData.map((item) => item.name))
const labelsWithYear = computed(() => chartData.map((item) => `${item.name} ${item.year}`))
const benefitData = computed(() => chartData.map((item) => item.totalBenefit))

// Configuration des données du graphique
const monthlyData = computed(() => ({
  labels: labels.value,
  datasets: [
    {
      label: 'Bénéfices totaux cumulés',
      data: benefitData.value,
      borderColor: '#AB7AE6',
      backgroundColor: 'rgba(0, 132, 206, 0.1)',
      pointBackgroundColor: '#AB7AE6',
      pointBorderColor: '#ffffff',
      pointBorderWidth: 3,
      pointRadius: 6,
      pointHoverRadius: 8,
      pointStyle: 'circle' as const,
      tension: 0.4,
      fill: true,
    },
  ],
}))

const createChart = () => {
  if (!chartCanvas.value) return

  const config: ChartConfiguration = {
    type: 'line',
    data: monthlyData.value,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: 'top',
          labels: {
            usePointStyle: true,
            padding: 20,
            font: {
              size: 13,
              weight: 'bold',
            },
          },
        },
        tooltip: {
          mode: 'index',
          intersect: false,
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          padding: 12,

          titleFont: {
            size: 14,
            weight: 'bold',
          },
          bodyFont: {
            size: 13,
          },
          callbacks: {
            title: function (context) {
              // Afficher le mois avec l'année dans le titre du tooltip
              return labelsWithYear.value[context[0].dataIndex]
            },
            label: function (context) {
              let label = context.dataset.label || ''
              if (label) {
                label += ': '
              }
              if (context.parsed.y !== null) {
                label += new Intl.NumberFormat('fr-FR', {
                  style: 'currency',
                  currency: 'XOF',
                  minimumFractionDigits: 0,
                }).format(context.parsed.y)
              }
              return label
            },
          },
        },
      },
      scales: {
        x: {
          grid: {
            display: false,
          },
          ticks: {
            font: {
              size: 12,
            },
          },
        },
        y: {
          beginAtZero: true,
          grid: {
            color: 'rgba(0, 0, 0, 0.05)',
          },
          ticks: {
            font: {
              size: 12,
            },
            callback: function (value) {
              return (
                new Intl.NumberFormat('fr-FR', {
                  notation: 'compact',
                  compactDisplay: 'short',
                }).format(value as number) + ' FCFA'
              )
            },
          },
        },
      },
      interaction: {
        mode: 'nearest',
        axis: 'x',
        intersect: false,
      },
    },
  }

  chartInstance = new Chart(chartCanvas.value, config)
}

// Mettre à jour le graphique quand les données changent
watch(
  () => chartData,
  () => {
    if (chartInstance) {
      chartInstance.data = monthlyData.value
      chartInstance.update()
    }
  },
  { deep: true },
)

onMounted(() => {
  createChart()
})

onUnmounted(() => {
  if (chartInstance) {
    chartInstance.destroy()
  }
})
</script>

<style scoped>
/* Styles optionnels */
</style>
