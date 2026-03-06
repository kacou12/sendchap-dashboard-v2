<template>
  <div class="px-4 bg-white">
    <!-- Header -->
    <header class="mb-6 space-y-1">
      <h1 class="text-md xl:text-xl font-bold font-merriweathersans leading-6 text-black">
        Conformite
      </h1>
      <p class="text-neutral-30 text-sm font-normal">
        Verification KYC et surveillance AML - Zone UEMOA
      </p>
    </header>

    <!-- Stats -->
    <section class="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
      <div class="rounded-xl border border-neutral-200 bg-white p-4 space-y-2">
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center">
            <Clock class="w-4 h-4 text-orange-500" />
          </div>
          <span class="text-sm text-muted-foreground">KYC en attente</span>
        </div>
        <p class="text-2xl font-bold text-neutral-900">{{ kycPendingCount }}</p>
      </div>
      <div class="rounded-xl border border-neutral-200 bg-white p-4 space-y-2">
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center">
            <AlertTriangle class="w-4 h-4 text-red-500" />
          </div>
          <span class="text-sm text-muted-foreground">Alertes critiques</span>
        </div>
        <p class="text-2xl font-bold text-neutral-900">{{ amlCriticalCount }}</p>
      </div>
      <div class="rounded-xl border border-neutral-200 bg-white p-4 space-y-2">
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
            <CheckCircle class="w-4 h-4 text-emerald-500" />
          </div>
          <span class="text-sm text-muted-foreground">KYC approuves (mois)</span>
        </div>
        <p class="text-2xl font-bold text-neutral-900">342</p>
      </div>
      <div class="rounded-xl border border-neutral-200 bg-white p-4 space-y-2">
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 rounded-lg bg-violet-100 flex items-center justify-center">
            <Shield class="w-4 h-4 text-violet-500" />
          </div>
          <span class="text-sm text-muted-foreground">Taux conformite</span>
        </div>
        <p class="text-2xl font-bold text-neutral-900">98.5%</p>
      </div>
    </section>

    <!-- Tabs -->
    <section>
      <CommonTabs
        mode="full-color"
        :full-width="false"
        align="left"
        v-model:activeTab="activeTab"
        :tabs="tabs"
      >
        <!-- KYC Tab -->
        <template #kyc>
          <div class="h-px bg-neutral-70 my-5" />

          <article class="cardContainer">
            <section class="flex flex-wrap items-center gap-3 mb-4">
              <CommonSelect
                v-model="kycStatusStr"
                title="Tous les statuts"
                border-color="border-neutral-60"
                :elements="kycStatusOptions"
              >
                <template #icon>
                  <Filter class="w-4 h-4 text-neutral-40 mr-1" />
                </template>
              </CommonSelect>

              <CommonSelect
                v-model="kycPageSizeStr"
                title="10 lignes"
                border-color="border-neutral-60"
                :elements="pageSizeOptions"
              />
            </section>

            <section class="mb-4">
              <SearchBar class="w-full xl:w-[30%]" />
            </section>
          </article>

          <section class="mt-4">
            <CommonDataTable
              :columns="kycColumns"
              :data="kycData?.items ?? []"
              :total="kycData?.metadata.count ?? 0"
              :default-page="kycFilters.pagination.page"
              :dynamic-width-columns="false"
              @prev-page="kycPrevPage"
              @next-page="kycNextPage"
              @go-to-page="kycGoToPage"
            />
          </section>
        </template>

        <!-- AML Tab -->
        <template #aml>
          <div class="h-px bg-neutral-70 my-5" />

          <article class="cardContainer">
            <section class="flex flex-wrap items-center gap-3 mb-4">
              <CommonSelect
                v-model="amlSeverityStr"
                title="Toutes les sévérités"
                border-color="border-neutral-60"
                :elements="amlSeverityOptions"
              >
                <template #icon>
                  <Filter class="w-4 h-4 text-neutral-40 mr-1" />
                </template>
              </CommonSelect>

              <CommonSelect
                v-model="amlPageSizeStr"
                title="10 lignes"
                border-color="border-neutral-60"
                :elements="pageSizeOptions"
              />
            </section>

            <section class="mb-4">
              <SearchBar class="w-full xl:w-[30%]" />
            </section>
          </article>

          <section class="mt-4 space-y-3">
            <div
              v-for="alert in amlData?.items ?? []"
              :key="alert.id"
              class="relative rounded-xl border bg-white overflow-hidden"
              :style="{ borderColor: AML_SEVERITY_CONFIG[alert.severity].borderColor }"
            >
              <div
                class="absolute left-0 inset-y-0 w-1"
                :style="{ backgroundColor: AML_SEVERITY_CONFIG[alert.severity].borderColor }"
              />
              <div class="pl-5 pr-4 py-4 flex items-center gap-3">
                <div
                  class="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                  :style="{ backgroundColor: AML_SEVERITY_CONFIG[alert.severity].color }"
                >
                  <AlertTriangle
                    class="w-4 h-4"
                    :style="{ color: AML_SEVERITY_CONFIG[alert.severity].borderColor }"
                  />
                </div>
                <div class="flex-1 min-w-0">
                  <div class="flex items-center gap-2">
                    <p class="text-sm font-semibold text-neutral-900">{{ alert.user_name }}</p>
                    <img
                      :src="`https://flagcdn.com/w80/${alert.country_iso}.png`"
                      :alt="alert.country_iso"
                      class="w-5 h-3.5 rounded-sm shadow-sm object-cover"
                    />
                  </div>
                  <p class="text-xs text-muted-foreground">{{ alert.description }}</p>
                  <p class="text-xs text-muted-foreground">{{ alert.date }}</p>
                </div>
                <div class="flex flex-col items-end gap-2">
                  <span
                    class="px-2.5 py-0.5 rounded-full text-xs font-medium border"
                    :style="{
                      backgroundColor: AML_SEVERITY_CONFIG[alert.severity].color,
                      color: AML_SEVERITY_CONFIG[alert.severity].borderColor,
                      borderColor: AML_SEVERITY_CONFIG[alert.severity].borderColor,
                    }"
                  >
                    {{ AML_SEVERITY_CONFIG[alert.severity].label }}
                  </span>
                  <p class="text-sm font-semibold text-neutral-700">
                    {{ alert.amount.toLocaleString('fr-FR') }} XOF
                  </p>
                </div>
                <AmlDetailModal :alert="alert" @validate="handleAmlValidate" />
              </div>
            </div>

            <div
              v-if="(amlData?.items ?? []).length === 0"
              class="rounded-xl border border-neutral-200 bg-white px-4 py-8 text-center text-sm text-muted-foreground"
            >
              Aucune alerte AML
            </div>
          </section>
        </template>
      </CommonTabs>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Clock, AlertTriangle, CheckCircle, Shield, Filter } from 'lucide-vue-next'
import type { Tab } from '@/core/interfaces/global.interface'
import CommonTabs from '@/shared/components/common/commonTabs.vue'
import CommonDataTable from '@/shared/components/common/commonDataTable.vue'
import CommonSelect from '@/shared/components/common/commonSelect.vue'
import SearchBar from '@/shared/components/SearchBar.vue'
import AmlDetailModal from '../components/modals/amlDetailModal.vue'
import { kycColumns } from '../components/tables/kycColumn'
import { AML_SEVERITY_CONFIG } from '../services/conformity-type'
import type { AmlAction, AmlSeverity, KycStatus } from '../services/conformity-type'
import { MOCK_KYC_VERIFICATIONS, MOCK_AML_ALERTS } from '../mocks/conformity.mock'
import { useKycQuery, useAmlQuery } from '../composables/useConformityQueries'

// ─── Tabs ─────────────────────────────────────────────────────────────────────

const tabs: Tab[] = [
  { id: 'kyc', label: 'Verifications KYC' },
  { id: 'aml', label: 'Alertes AML' },
]

const activeTab = ref<string | null>('kyc')

// ─── Stats ────────────────────────────────────────────────────────────────────

const kycPendingCount = computed(
  () => MOCK_KYC_VERIFICATIONS.filter((k) => k.status === 'pending').length,
)
const amlCriticalCount = computed(
  () => MOCK_AML_ALERTS.filter((a) => a.severity === 'critical').length,
)

// ─── KYC ──────────────────────────────────────────────────────────────────────

const {
  data: kycData,
  filters: kycFilters,
  nextPage: kycNextPage,
  prevPage: kycPrevPage,
  goToPage: kycGoToPage,
} = useKycQuery()

const kycStatusStr = computed({
  get: () => kycFilters.status ?? 'all',
  set: (v) => {
    kycFilters.status = v === 'all' ? undefined : (v as KycStatus)
  },
})

const kycPageSizeStr = computed({
  get: () => String(kycFilters.pagination.limit),
  set: (v) => {
    kycFilters.pagination.limit = Number(v)
    kycFilters.pagination.page = 1
  },
})

// ─── AML ──────────────────────────────────────────────────────────────────────

const {
  data: amlData,
  filters: amlFilters,
  nextPage: amlNextPage,
  prevPage: amlPrevPage,
  goToPage: amlGoToPage,
} = useAmlQuery()

const amlSeverityStr = computed({
  get: () => amlFilters.severity ?? 'all',
  set: (v) => {
    amlFilters.severity = v === 'all' ? undefined : (v as AmlSeverity)
  },
})

const amlPageSizeStr = computed({
  get: () => String(amlFilters.pagination.limit),
  set: (v) => {
    amlFilters.pagination.limit = Number(v)
    amlFilters.pagination.page = 1
  },
})

function handleAmlValidate(id: string, _action: AmlAction, _comment: string) {
  const idx = MOCK_AML_ALERTS.findIndex((a) => a.id === id)
  if (idx !== -1) MOCK_AML_ALERTS.splice(idx, 1)
}

// ─── Filter options ───────────────────────────────────────────────────────────

const kycStatusOptions = [
  { name: 'Tous les statuts', value: 'all' },
  { name: 'En attente', value: 'pending' },
  { name: 'En revue', value: 'in_review' },
  { name: 'Approuvé', value: 'approved' },
  { name: 'Rejeté', value: 'rejected' },
]

const amlSeverityOptions = [
  { name: 'Toutes les sévérités', value: 'all' },
  { name: 'Faible', value: 'low' },
  { name: 'Moyen', value: 'medium' },
  { name: 'Elevé', value: 'high' },
  { name: 'Critique', value: 'critical' },
]

const pageSizeOptions = [
  { name: '10 lignes', value: '10' },
  { name: '25 lignes', value: '25' },
  { name: '50 lignes', value: '50' },
]
</script>
