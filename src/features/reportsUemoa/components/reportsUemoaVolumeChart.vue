<template>
  <div class="cardContainer border rounded-xl p-5 bg-white">
    <div class="mb-4">
      <h2 class="text-sm font-semibold text-foreground">Evolution du volume</h2>
      <p class="text-xs text-muted-foreground mt-0.5">Volume mensuel en milliards XOF</p>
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
      label: 'Volume',
      data: data.volume,
      borderColor: '#9ca3af',
      backgroundColor: 'rgba(156,163,175,0.18)',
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
  interaction: { mode: 'index', intersect: false },
  plugins: {
    legend: { display: false },
    tooltip: {
      callbacks: {
        label: (ctx) => ` Volume: ${ctx.parsed.y?.toFixed(1)} Mrd XOF`,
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
