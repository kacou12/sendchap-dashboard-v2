<template>
  <div class="px-4 py-8 space-y-6 min-h-screen">
    <!-- Top bar -->
    <section class="flex justify-center">
      <span
        class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-neutral-200 text-xs text-muted-foreground bg-white"
      >
        <Settings class="w-3.5 h-3.5" /> Acces Administrateur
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
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Globe, Settings } from 'lucide-vue-next'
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
    name: AppRoute.DASHBOARD.name,
    params: { scope: _region },
  })
}
</script>
