<template>
  <div class="cardContainer border rounded-xl p-5 bg-white">
    <!-- Header: titre + légende + tabs -->
    <div class="flex items-start justify-between gap-4 flex-wrap mb-4">
      <div>
        <h2 class="text-sm font-semibold text-foreground">Volume par Reseau</h2>
        <div class="flex flex-wrap gap-4 mt-2">
          <div v-for="net in NETWORKS" :key="net.code" class="flex items-center gap-1.5">
            <span
              class="w-2.5 h-2.5 rounded-full inline-block"
              :style="{ backgroundColor: net.color }"
            />
            <span class="text-xs text-muted-foreground">{{ net.name }}</span>
            <span class="text-xs font-bold text-foreground">{{
              currentData.totals[net.code as keyof typeof currentData.totals]
            }}</span>
          </div>
        </div>
      </div>

      <CommonTabs
        :tabs="PERIOD_TABS"
        v-model:activeTab="activePeriod"
        :fullWidth="false"
        mode="full-color"
      />
    </div>

    <!-- Chart -->
    <div class="h-64">
      <Line :data="chartData" :options="chartOptions" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Filler,
  Tooltip,
  type ChartOptions,
} from 'chart.js'
import CommonTabs from '@/shared/components/common/commonTabs.vue'
import { OVERVIEW_UEMOA_NETWORK_MOCK } from '../services/overview-uemoa-constants'

ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale, Filler, Tooltip)

const PERIOD_TABS = [
  { id: '7j', label: '7j' },
  { id: '15j', label: '15j' },
  { id: '30j', label: '30j' },
]

const NETWORKS = [
  { code: 'orange', name: 'Orange', color: '#f58220' },
  { code: 'mtn', name: 'MTN', color: '#ffc403' },
  { code: 'wave', name: 'Wave', color: '#1dc8ff' },
]

const activePeriod = ref<string>('15j')

const currentData = computed(
  () => OVERVIEW_UEMOA_NETWORK_MOCK[activePeriod.value as keyof typeof OVERVIEW_UEMOA_NETWORK_MOCK],
)

const chartData = computed(() => ({
  labels: currentData.value.labels,
  datasets: [
    {
      label: 'Orange',
      data: currentData.value.orange,
      borderColor: '#f58220',
      backgroundColor: 'rgba(245,130,32,0.12)',
      fill: true,
      tension: 0.4,
      pointRadius: 0,
      borderWidth: 2,
    },
    {
      label: 'MTN',
      data: currentData.value.mtn,
      borderColor: '#ffc403',
      backgroundColor: 'rgba(255,196,3,0.10)',
      fill: true,
      tension: 0.4,
      pointRadius: 0,
      borderWidth: 2,
    },
    {
      label: 'Wave',
      data: currentData.value.wave,
      borderColor: '#1dc8ff',
      backgroundColor: 'rgba(29,200,255,0.10)',
      fill: true,
      tension: 0.4,
      pointRadius: 0,
      borderWidth: 2,
    },
  ],
}))

const chartOptions = computed<ChartOptions<'line'>>(() => ({
  responsive: true,
  maintainAspectRatio: false,
  interaction: {
    mode: 'index',
    intersect: false,
  },
  plugins: {
    legend: { display: false },
    tooltip: {
      callbacks: {
        label: (ctx) => ` ${ctx.dataset.label}: ${ctx.parsed.y?.toFixed(1)}Mrd XOF`,
      },
    },
  },
  scales: {
    x: {
      grid: { display: false },
      ticks: {
        color: '#9ca3af',
        font: { size: 11 },
        maxRotation: 0,
      },
      border: { display: false },
    },
    y: {
      beginAtZero: true,
      grid: {
        color: 'rgba(0,0,0,0.06)',
        lineWidth: 1,
      },
      border: { display: false, dash: [4, 4] },
      ticks: {
        color: '#9ca3af',
        font: { size: 11 },
        callback: (value) => `${value}Mrd`,
      },
    },
  },
}))
</script>
