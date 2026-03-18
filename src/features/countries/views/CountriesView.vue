<template>
  <div class="min-h-screen flex flex-col">
    <!-- ── Header ─────────────────────────────────────────────────────────── -->
    <header class="flex items-center justify-between px-6 py-4 border-b border-neutral-70 bg-white">
      <div class="flex items-center gap-3 w-[95%] md:w-[80%] xl:w-[60%] mx-auto">
        <div class="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shrink-0">
          <Globe class="w-5 h-5 text-white" />
        </div>
        <div>
          <p class="text-lg font-bold text-gray-900 leading-tight">Send Chap</p>
          <p class="text-[11px] text-muted-foreground leading-tight">
            Plateforme de gestion des transferts
          </p>
        </div>
      </div>
    </header>

    <!-- ── Content ────────────────────────────────────────────────────────── -->
    <div class="px-4 py-8 space-y-6 flex-1">
      <section class="flex justify-center">
        <span
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-primary/30 text-xs font-medium text-primary bg-primary/5"
        >
          <Shield class="w-3.5 h-3.5" />
          Accès Administrateur
        </span>
      </section>
      <!-- Page title -->
      <section class="text-center">
        <h1 class="text-2xl md:text-3xl font-bold font-merriweathersans">
          Selectionnez votre region d'operation
        </h1>
      </section>

      <!-- Tabs -->
      <CommonTabs
        v-model:activeTab="activeTab"
        :tabs="tabsDef"
        :fullWidth="false"
        align="center"
        mode="full-color"
      >
        <template #icon-regions>
          <Globe class="w-4 h-4" />
        </template>
        <template #icon-manage>
          <Settings class="w-4 h-4" />
        </template>

        <template #regions>
          <CountriesRegionsTab @select-region="selectRegion" />
        </template>

        <template #manage>
          <CountriesManageTab />
        </template>
      </CommonTabs>
      <!-- <div class="h-[900px] w-full"></div> -->
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Globe, Settings, Shield } from 'lucide-vue-next'
import CommonTabs from '@/shared/components/common/commonTabs.vue'
import CountriesRegionsTab from '../components/CountriesRegionsTab.vue'
import CountriesManageTab from '../components/CountriesManageTab.vue'
import type { Tab } from '@/core/interfaces/global.interface'
import type { Region } from '@/core/config/region/region.types'
import { useScopeStore } from '@/shared/composables/useScope'
import { useRouter } from 'vue-router'
import { AppRoute } from '@/core/constants/app-route'

const router = useRouter()
const { setScope } = useScopeStore()

const tabsDef: Tab[] = [
  { id: 'regions', label: 'Regions' },
  { id: 'manage', label: 'Gerer les pays' },
]

const activeTab = ref<string>('regions')

function selectRegion(_region: Region) {
  setScope(_region)
  router.push({
    name: AppRoute.OVERVIEW_UEMOA.name,
    params: { scope: _region },
  })
}
</script>
