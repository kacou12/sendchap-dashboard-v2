<template>
  <div class="flex pt-[75px] xl:pt-0 h-screen">
    <!-- DEBUT NAVBAR  -->
    <NavBar></NavBar>
    <!-- FIN NAVBAR -->

    <!-- DEBUT BARRE DES MENUS -->
    <AsideBar
      class="hidden xl:block"
      :class="[isSidebarExpanded ? 'w-[290px]' : 'w-[85px]', 'transition-width-animation']"
    >
    </AsideBar>
    <!-- FIN BARRE DES MENUS -->

    <!-- DEBUT DES PAGES DU ROUTER -->
    <div class="xl:flex-1 w-full flex flex-col">
      <section class="h-[73px] border-b-1 border-b-gray-300 flex justify-end items-center pr-5">
        <ProfileMenu></ProfileMenu>
      </section>
      <section class="flex-1 overflow-y-scroll">
        <div class="relative min-h-full p-[2px] lg:p-4">
          <div
            class="absolute inset-0 bg-size-[800px] bg-center bg-repeat opacity-[0.07] bg-[url(/images/doodle.jpg)] pointer-events-none z-0"
          ></div>
          <div class="containerMax relative z-10">
            <router-view></router-view>
          </div>
        </div>
      </section>
    </div>
    <!-- FIN DES PAGES DU ROUTER -->

    <!-- BOUTON SCROLL TO TOP -->
    <!-- <Transition name="fade-scale">
      <button
        v-if="showScrollTop"
        @click="scrollToTop"
        class="fixed bottom-6 right-6 z-50 h-12 w-12 rounded-full bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 transition-all duration-300 hover:scale-110 flex items-center justify-center group"
        aria-label="Retour en haut"
      >
        <ChevronUp class="h-6 w-6 transition-transform group-hover:-translate-y-0.5" />
      </button>
    </Transition> -->
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/features/auth/stores/useAuthStore'
import AsideBar from '@/shared/components/aside/asideBar.vue'
import NavBar from '@/shared/components/aside/navBar.vue'
import { ChevronUp } from 'lucide-vue-next'
import { storeToRefs } from 'pinia'
import { onMounted, onUnmounted, provide, ref } from 'vue'
import { sidebarStateKey } from './provide-state-key'
import ProfileMenu from '../components/common/v2/profileMenu.vue'

let widthAsideBar = 500
const { user } = storeToRefs(useAuthStore())

const isOpen = ref(false)
const showScrollTop = ref(false)

const handleScroll = () => {
  showScrollTop.value = window.scrollY > 300
}

// Fonction pour remonter en haut
const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  })
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

const isSidebarExpanded = ref(true)

function toggleSidebarExpanded() {
  isSidebarExpanded.value = !isSidebarExpanded.value
}

provide(sidebarStateKey, {
  isSidebarExpanded,
  toggleSidebarExpanded,
})
</script>

<style scoped>
.transition-width-animation {
  transition: width 0.5s ease-in-out;
}

.fadeslide-enter-active,
.fadeslide-leave-active {
  transition: all 0.5s ease-in-out;
}

.fadeslide-enter-from {
  opacity: 0;
  transform: translateX(10px);
}

.fadeslide-leave-to {
  opacity: 0;
  transform: translateX(-10px);
}

/* Animation pour le bouton scroll to top */
.fade-scale-enter-active,
.fade-scale-leave-active {
  transition: all 0.3s ease;
}

.fade-scale-enter-from,
.fade-scale-leave-to {
  opacity: 0;
  transform: scale(0.8) translateY(10px);
}
</style>
