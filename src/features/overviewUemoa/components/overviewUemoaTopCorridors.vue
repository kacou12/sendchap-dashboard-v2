<template>
  <div class="cardContainer border rounded-xl p-5 bg-white">
    <h2 class="text-sm font-semibold text-foreground mb-4">Top Corridors UEMOA</h2>

    <div class="h-72">
      <Bar :data="chartData" :options="chartOptions" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Bar } from 'vue-chartjs'
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  type ChartOptions,
} from 'chart.js'
import { OVERVIEW_UEMOA_TOP_CORRIDORS_MOCK } from '../services/overview-uemoa-constants'

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip)

const corridors = OVERVIEW_UEMOA_TOP_CORRIDORS_MOCK

const chartData = computed(() => ({
  labels: corridors.map((c) => c.label),
  datasets: [
    {
      data: corridors.map((c) => c.volume / 1_000_000_000),
      backgroundColor: '#22C55E',
      borderRadius: 4,
      barThickness: 22,
    },
  ],
}))

const chartOptions = computed<ChartOptions<'bar'>>(() => ({
  indexAxis: 'y' as const,
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: '#fff',
      titleColor: '#22C55E',
      bodyColor: '#22C55E',
      borderColor: '#e5e7eb',
      borderWidth: 1,
      padding: 10,
      callbacks: {
        title: (ctx) => ctx[0]?.label,
        label: (ctx) => `Volume : ${ctx.parsed.x?.toFixed(2)} Mrd XOF`,
      },
    },
  },
  scales: {
    x: {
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
    y: {
      grid: { display: false },
      border: { display: false },
      ticks: {
        color: '#374151',
        font: { size: 12 },
      },
    },
  },
}))
</script>
