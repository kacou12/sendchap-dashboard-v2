<template>
  <div class="flex h-screen w-full">
    <!-- Section gauche -->
    <div class="flex flex-col justify-center items-center w-full md:w-1/2 bg-white p-8">
      <div class="w-full max-w-md">
        <div class="flex justify-left mb-5">
          <img :src="appicons" alt="Logo" class="w-14 h-14" />
        </div>
        <h1 class="text-3xl font-merriweather font-semibold mb-2 text-neutral-10">
          Sélectionnez votre région
        </h1>
        <p class="text-neutral-20 mb-8">
          Choisissez la région pour accéder à votre tableau de bord.
        </p>

        <div class="grid grid-cols-1 gap-4">
          <button
            v-for="continent in enabledContinents"
            :key="continent.value"
            @click="selectRegion(continent.value)"
            class="flex items-center gap-4 p-5 rounded-xl border border-neutral-70 bg-white hover:border-primary-40 hover:bg-primary-90 transition-all duration-200 cursor-pointer group"
          >
            <span class="text-4xl">{{ continent.emoji }}</span>
            <div class="text-left">
              <p class="text-lg font-semibold text-neutral-10 group-hover:text-primary-40">
                {{ continent.label }}
              </p>
              <p class="text-sm text-neutral-40">
                {{ continent.countries.length }} pays disponibles
              </p>
            </div>
            <svg
              class="ml-auto w-5 h-5 text-neutral-50 group-hover:text-primary-40 transition-colors"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
      </div>
    </div>
    <!-- Section droite -->
    <div
      class="hidden md:block w-1/2 bg-cover bg-center bg-[url('/src/assets/images/fonds/Section.png')]"
    ></div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { CONTINENTS_CONFIG } from '@/core/config/continents.config'
import { useScopeStore } from '@/shared/composables/useScope'
import { AppRoute } from '@/core/constants/app-route'
import type { Continent } from '@/shared/types/continent.types'

const router = useRouter()
const { setScope } = useScopeStore()

const appicons = new URL('/src/assets/appicons.png', import.meta.url).href

const enabledContinents = CONTINENTS_CONFIG.filter((c) => c.enabled)

function selectRegion(continent: Continent) {
  setScope(continent)
  router.push({
    name: AppRoute.DASHBOARD.name,
    params: { scope: continent },
  })
}
</script>
