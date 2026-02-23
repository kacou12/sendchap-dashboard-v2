<template>
  <!-- bg-[#F8F8FC] -->
  <div class="h-full bg-[#F8F8FC]">
    <aside
      id="logo-sidebar"
      class="h-full border-r border-gray-200 flex flex-col"
      aria-label="Sidebar"
    >
      <!-- Logo et sélection du pays -->
      <div class="">
        <div class="flex items-center p-4">
          <!-- <img src="" alt="Logo" class="w-10 h-10 mr-2" /> -->
          <img :src="mini_app_icons" alt="Logo" class="w-10 h-10 mr-2" />
          <div
            class="overflow-hidden transition-all duration-300 ease-in-out"
            :class="isSidebarExpanded ? 'max-w-xs opacity-100 delay-500' : 'max-w-0 opacity-0'"
          >
            <div class="whitespace-nowrap">
              <h2 class="font-medium text-sm">Send Chap</h2>
              <p class="text-xs text-neutral-30">Espace administration</p>
            </div>
          </div>
        </div>

        <!-- Bouton sélection du pays -->
        <!-- <div class="relative text-left">
          <CountrySelect v-if="user"></CountrySelect>
        </div> -->

        <div class="w-full h-[1px] bg-gray-300" />
      </div>

      <section class="flex-1">
        <AsideNavigation></AsideNavigation>
      </section>

      <!-- Footer utilisateur -->
      <section class="p-4 border-t">
        <ProfileMenu />
      </section>
    </aside>
  </div>
</template>

<script setup lang="ts">
import { inject } from 'vue'
import AsideNavigation from '../asideNavigation.vue'
import ProfileMenu from '@/shared/components/common/v2/profileMenu.vue'
import { sidebarStateKey } from '@/shared/layouts/provide-state-key'

const mini_app_icons = new URL('/src/assets/mini_app_icons.png', import.meta.url).href

const { isSidebarExpanded } = inject(sidebarStateKey)!
</script>

<style scoped></style>
