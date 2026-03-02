<template>
  <div clas+s="px-4 bg-white">
    <!-- Header -->
    <header class="mb-6 space-y-1">
      <h1 class="text-md xl:text-xl font-bold font-merriweathersans leading-6 text-black">
        Transactions UEMOA
      </h1>
      <p class="text-neutral-30 text-sm font-normal">Gestion des transactions UEMOA</p>
    </header>

    <div class="h-px bg-neutral-70 my-5"></div>

    <!-- Tabs filtre statut -->
    <section>
      <CommonTabs
        mode="full-color"
        :full-width="false"
        align="left"
        v-model:activeTab="activeTab"
        :tabs="tabs"
      >
        <template #recentes>
          <!-- Contenu : transactions récentes -->
        </template>

        <template #a_rembourser>
          <!-- Contenu : transactions à rembourser -->
        </template>

        <template #en_attente>
          <!-- Contenu : transactions en attente -->
        </template>

        <template #en_cours>
          <!-- Contenu : transactions en cours -->
        </template>
      </CommonTabs>
    </section>

    <!-- Table -->
    <section class="mt-4">
      <CommonDataTable
        :columns="transactionUemoaColumn"
        :data="data?.items ?? []"
        :total="data?.metadata.count ?? 0"
        :default-page="filters.pagination.page"
        :dynamic-width-columns="false"
        @prev-page="prevPage"
        @next-page="nextPage"
        @go-to-page="goToPage"
      />
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Tab } from '@/core/interfaces/global.interface'
import CommonTabs from '@/shared/components/common/commonTabs.vue'
import CommonDataTable from '@/shared/components/common/commonDataTable.vue'
import { transactionUemoaColumn } from '../../components/tables/transactionUemoaColumn'
import { useTransactionUemoaQuery } from '../../composables/useTransactionUemoaQueries'

const tabs: Tab[] = [
  { id: 'recentes', label: 'Recentes' },
  { id: 'a_rembourser', label: 'A rembourser' },
  { id: 'en_attente', label: 'En attente' },
  { id: 'en_cours', label: 'En cours' },
]

const activeTab = ref<string | null>('recentes')

const { data, filters, nextPage, prevPage, goToPage } = useTransactionUemoaQuery()

// Sync onglet actif → filtres
watch(activeTab, (tab) => {
  filters.status = undefined
  filters.state = undefined

  if (tab === 'a_rembourser') filters.state = 'Refund'
  else if (tab === 'en_attente') filters.status = 'Pending'
  else if (tab === 'en_cours') filters.status = 'Processing'
})
</script>
