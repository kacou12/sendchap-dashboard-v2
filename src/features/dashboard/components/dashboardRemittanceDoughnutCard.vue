<template>
  <div
    :key="componentKey"
    class="bg-white p-5 rounded-xl shadow border border-neutral-70 flex flex-col justify-between gap-6 font-worksans"
  >
    <section
      class="flex flex-col sm:flex-row sm:justify-between sm:items-end xl:h-[150px] sm:h-[100px] sm:space-x-3"
    >
      <!-- chart doughnut -->
      <div
        class="sm:max-w-[30%] xl:w-[150px] h-[100px] sm:h-full flex items-center"
        v-if="data.sum_txns_group_by_country!.length > 0"
      >
        <doughnut-chart ref="doughnutRef" class="mb-2" :data="chartData" :options="chartOptions" />
      </div>
      <!-- informations transaction -->
      <div class="flex h-full flex-col w-full xl:justify-between justify-around pt-2">
        <article class="flex justify-center sm:justify-between w-full">
          <p class="font-medium text-[16px]">{{ title }}</p>
        </article>

        <div>
          <article class="mb-2">
            <p class="text-sm font-medium text-center sm:text-left text-neutral-20">
              {{ subTitle }}
            </p>
          </article>

          <article class="flex items-center flex-col sm:flex-row sm:justify-between">
            <p class="font-merriweathersans font-bold text-lg xl:text-[28px]">
              {{ formatPrice(data.sum_txns, currency) }}
            </p>
          </article>
        </div>
      </div>
    </section>

    <div class="my-2 h-[1px] bg-neutral-70 mx-4"></div>

    <!-- info countries -->
    <section
      v-if="data.sum_txns_group_by_country!.length > 0"
      class="flex flex-col justify-between gap-2 text-neutral-20 font-[16px] mx-5"
    >
      <article
        class="flex justify-between items-center"
        v-for="(item, index) in data.sum_txns_group_by_country"
        :key="item.country.code"
      >
        <div class="flex items-center gap-2">
          <img
            width="32"
            height="24"
            :src="item.country.flag_url"
            :alt="item.country.name"
            class="rounded-sm"
          />
          <span class="text-sm">{{ item.country.name }}</span>
        </div>
        <p>{{ formatPrice(item.sum_txns, currency) }}</p>
        <p v-if="data.sum_txns == 0">100 %</p>
        <p v-else>{{ Math.round((item.sum_txns * 100) / data.sum_txns) }} %</p>
      </article>
    </section>

    <section v-else>
      <p class="text-sm font-medium text-neutral-20 mx-5 text-center">Aucune transaction trouvée</p>
    </section>
  </div>
</template>

<script setup lang="ts">
interface CustomDataPoint {
  id: string
  value: number
  label: string
  amount: string
  percentage: string
  color: string
}

import {
  ArcElement,
  Chart,
  Chart as ChartJS,
  Legend,
  Title,
  Tooltip,
  type ChartData,
  type ChartOptions,
} from 'chart.js'

import { Doughnut as DoughnutChart } from 'vue-chartjs'

import type { CustomRemittanceChartDataBloc } from '@/features/dashboard/services/dashboard-remittance-type'
import { computed, onBeforeUnmount, onMounted, ref, watch, type PropType } from 'vue'
import { createDecreasingArray, formatPrice } from '@/shared/helpers/common.helpers'

ChartJS.register(ArcElement, Title, Tooltip, Legend)

setTimeout(() => {
  ChartJS.register(customDoughnutPlugin)
}, 100)

// Couleurs pour les pays européens et africains
const countryColors = {
  FR: '#0055A4', // France - Bleu
  BE: '#FDDA24', // Belgique - Jaune/Or
  CI: '#FF8C42', // Côte d'Ivoire - Orange
  SN: '#22C55E', // Sénégal - Vert
  ML: '#3B82F6', // Mali - Bleu
  BF: '#EF4444', // Burkina Faso - Rouge
  default: '#808080', // Couleur par défaut
} as const

const getCountryColor = (countryCode: string): string => {
  const k = countryCode as keyof typeof countryColors
  return countryColors[k] || countryColors.default
}

const customDoughnutPlugin = {
  id: 'customDoughnutPlugin',

  afterDraw: (chart: ChartJS) => {
    if (data.sum_txns == 0) {
      return
    }
    const { ctx } = chart
    const meta = chart.getDatasetMeta(0)
    const GAP_ANGLE = 0.02

    if (!meta.data || (meta.data! as Array<any>).length == 0) return

    ctx.save()
    const firstDatapoint = meta.data[0]
    ctx.beginPath()
    // @ts-ignore
    ctx.arc(firstDatapoint.x, firstDatapoint.y, firstDatapoint.outerRadius + 1, 0, Math.PI * 2)
    ctx.fillStyle = 'white'
    ctx.fill()

    meta.data.forEach((datapoint: any, index) => {
      const radiusMultipliers = createDecreasingArray({
        numberOfElements: data.sum_txns_group_by_country!.length,
      })

      const { x, y } = datapoint
      const innerRadius = datapoint.innerRadius * radiusMultipliers[index]!
      const outerRadius = datapoint.outerRadius
      const startAngle = datapoint.startAngle + GAP_ANGLE
      const endAngle = datapoint.endAngle - GAP_ANGLE

      ctx.beginPath()
      ctx.arc(x, y, outerRadius, startAngle, endAngle)
      ctx.arc(x, y, innerRadius, endAngle, startAngle, true)
      ctx.closePath()

      // @ts-ignore
      ctx.fillStyle = chart.data.datasets[0].backgroundColor![index] as string
      ctx.fill()
    })

    ctx.restore()
  },
}

const isRegister = ref(false)
const componentKey = ref(0)
const doughnutRef = ref()

setTimeout(() => {
  isRegister.value = true
}, 200)

const currentChartDataValues = computed<number[]>(() => {
  if (!isRegister.value) return []
  return data.sum_txns_group_by_country?.map((d) => {
    return Math.round((d.sum_txns * 100) / data.sum_txns)
  }) as number[]
})

watch(
  isRegister,
  () => {
    componentKey.value += 1
  },
  { once: true },
)

const { data, currency } = defineProps({
  title: {
    type: String,
    required: false,
    default: 'Flux collecté en EURO',
  },
  subTitle: {
    type: String,
    required: true,
  },
  currency: {
    type: String,
    required: false,
    default: '€',
  },
  data: {
    type: Object as PropType<CustomRemittanceChartDataBloc>,
    required: true,
  },
})

const currentData = computed(() => {
  return data.sum_txns_group_by_country!.length
})

const radiusMultipliers = computed(() => {
  return createDecreasingArray({ numberOfElements: data.sum_txns_group_by_country!.length })
})

const chartData = computed<ChartData<'doughnut', number[], CustomDataPoint>>(() => {
  return {
    datasets: [
      {
        borderWidth: 0,
        data: currentChartDataValues.value,
        backgroundColor: data.sum_txns_group_by_country!.map((d, index) => {
          return getCountryColor(d.country.code)
        }),
        circumference: 360,
      },
    ],
  }
})

const arrayTooltips = ref(
  data.sum_txns_group_by_country!.map((d, index) => {
    return {
      id: index.toString(),
      amount: d.sum_txns.toString(),
      color: getCountryColor(d.country.code),
      label: d.country,
      percentage: Math.round((d.sum_txns * 100) / data.sum_txns).toString(),
      value: data.sum_txns,
    }
  }),
)

const chartOptions: ChartOptions<'doughnut'> = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: '70%',
  aspectRatio: 1,

  plugins: {
    tooltip: {
      enabled: false,
      external: function (context) {
        let tooltipEl = document.getElementById('chartjs-tooltip')

        if (!tooltipEl) {
          tooltipEl = document.createElement('div')
          tooltipEl.id = 'chartjs-tooltip'
          tooltipEl.innerHTML = '<div></div>'
          document.body.appendChild(tooltipEl)
        }

        const tooltipModel = context.tooltip
        if (tooltipModel.opacity === 0) {
          tooltipEl.style.opacity = '0'
          return
        }

        if (tooltipModel.body) {
          const dataPoint = tooltipModel.dataPoints[0]
          const countryData = arrayTooltips.value[dataPoint!.dataIndex]

          const innerHtml = `
                <div class="text-xs bg-white rounded-md p-5 shadow-lg font-worksans">
                    <section class="flex gap-1 items-center">
                        <div style="background-color: ${countryData?.color};" class="w-2 h-2 rounded-full"></div>
                        <p class="font-bold">${countryData?.label.name}</p>
                    </section>
                    <section>
                        <p class="font-medium text-neutral-20">${formatPrice(parseInt(countryData!.amount))} ${currency} / ${formatPrice(countryData!.value)} ${currency}</p>
                    </section>
                    <section class="font-medium  text-neutral-20">
                        <p>soit ${countryData?.percentage}%</p>
                    </section>
                 </div>`

          tooltipEl.querySelector('div')!.innerHTML = innerHtml
        }

        const position = context.chart.canvas.getBoundingClientRect()
        const bodyFont = { size: 14 }

        tooltipEl.style.opacity = '1'
        tooltipEl.style.position = 'absolute'
        tooltipEl.style.left = position.left + window.pageXOffset + tooltipModel.caretX + 30 + 'px'
        tooltipEl.style.top = position.top + window.pageYOffset + tooltipModel.caretY + 'px'
        tooltipEl.style.pointerEvents = ''
        tooltipEl.style.transition = 'all .3s ease'
      },
    },

    legend: {
      display: true,
      position: 'top',
    },
  },
}

onBeforeUnmount(() => {
  ChartJS.unregister(customDoughnutPlugin)
})

onMounted(() => {
  data.sum_txns_group_by_country?.map((d) => {
    return Math.round((d.sum_txns * 100) / data.sum_txns)
  }) as number[]
})
</script>

<style scoped>
.card {
  width: 300px;
}
</style>
