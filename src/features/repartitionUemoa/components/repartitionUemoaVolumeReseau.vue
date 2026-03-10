<template>
  <div class="cardContainer border rounded-xl p-5 bg-white space-y-4">
    <!-- Header -->
    <div>
      <h2 class="text-sm font-semibold text-foreground">Volume par Reseau</h2>
      <!-- Légende -->
      <div class="flex flex-wrap gap-x-5 gap-y-1 mt-2">
        <div
          v-for="op in volumeData.operators"
          :key="op.code"
          class="flex items-center gap-1.5"
        >
          <span
            class="w-2.5 h-2.5 rounded-full inline-block shrink-0"
            :style="{ backgroundColor: op.color }"
          />
          <span class="text-xs text-muted-foreground">{{ op.name }}</span>
          <span class="text-xs font-bold text-foreground">{{ op.total }}</span>
        </div>
      </div>
    </div>

    <!-- Chart -->
    <div class="h-72">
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
import type { RepartitionUemoaVolumeData } from '../services/repartition-uemoa-type'

ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale, Filler, Tooltip)

const props = defineProps<{
  volumeData: RepartitionUemoaVolumeData
}>()

const chartData = computed(() => ({
  labels: props.volumeData.labels,
  datasets: props.volumeData.operators.map((op) => ({
    label: op.name,
    data: op.data,
    borderColor: op.color,
    backgroundColor: 'transparent',
    tension: 0.4,
    pointRadius: 0,
    borderWidth: 2,
  })),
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
        label: (ctx) => ` ${ctx.dataset.label}: ${ctx.parsed.y} M XOF`,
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
        maxTicksLimit: 8,
      },
      border: { display: false },
    },
    y: {
      beginAtZero: true,
      grid: {
        color: 'rgba(0,0,0,0.06)',
      },
      border: { display: false, dash: [4, 4] },
      ticks: {
        color: '#9ca3af',
        font: { size: 11 },
        callback: (value) => `${value} M`,
      },
    },
  },
}))
</script>
