<template>
  <div class="cardContainer border rounded-xl p-5 bg-white">
    <div class="mb-4">
      <h2 class="text-sm font-semibold text-foreground">Evolution des revenus</h2>
      <p class="text-xs text-muted-foreground mt-0.5">Revenus mensuels en millions XOF</p>
    </div>
    <div class="h-64">
      <Line :data="chartData" :options="chartOptions" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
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
import { REPORTS_UEMOA_MONTHLY_MOCK } from '../services/reports-uemoa-constants'

ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale, Filler, Tooltip)

const data = REPORTS_UEMOA_MONTHLY_MOCK

const chartData = computed(() => ({
  labels: data.labels,
  datasets: [
    {
      label: 'Revenus',
      data: data.revenue,
      borderColor: 'transparent',
      backgroundColor: '#374151',
      pointRadius: 5,
      pointHoverRadius: 7,
      pointBackgroundColor: '#374151',
      fill: false,
      showLine: false,
      tension: 0,
    },
  ],
}))

const chartOptions = computed<ChartOptions<'line'>>(() => ({
  responsive: true,
  maintainAspectRatio: false,
  interaction: { mode: 'index', intersect: false },
  plugins: {
    legend: { display: false },
    tooltip: {
      callbacks: {
        label: (ctx) => ` Revenus: ${ctx.parsed.y} M XOF`,
      },
    },
  },
  scales: {
    x: {
      grid: { display: false },
      ticks: { color: '#9ca3af', font: { size: 11 }, maxRotation: 0 },
      border: { display: false },
    },
    y: {
      beginAtZero: true,
      grid: { color: 'rgba(0,0,0,0.06)', lineWidth: 1 },
      border: { display: false, dash: [4, 4] },
      ticks: {
        color: '#9ca3af',
        font: { size: 11 },
        callback: (value) => `${value}`,
      },
    },
  },
}))
</script>
