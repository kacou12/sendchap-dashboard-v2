<template>
  <div class="w-full">
    <!-- En-tête du menu dropdown (cliquable) -->
    <div
      class="flex items-center justify-between py-2 px-1.25 cursor-pointer transition-colors duration-300 hover:bg-black/10 hover:rounded-lg"
      :class="{ 'bg-black/10 rounded-lg': isOpen }"
      @click="toggleDropdown"
    >
      <div class="flex items-center">
        <component :is="icon" v-if="icon" class="mr-2.5 w-4 h-4 text-neutral-40" />
        <span class="text-sm text-neutral-20">{{ title }}</span>
      </div>
      <ChevronRight
        class="w-4 h-4 transition-transform duration-300 ease-in-out"
        :class="{ 'rotate-90': isOpen }"
      />
    </div>

    <!-- Contenu du sous-menu -->
    <transition name="dropdown">
      <div class="overflow-hidden flex flex-col" v-if="isOpen">
        <slot></slot>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ChevronRight } from 'lucide-vue-next'

interface DropdownMenuProps {
  title: string
  icon?: any // Optionnel, pour le composant d'icône
  initialOpen?: boolean // État initial du dropdown
}

const props = defineProps<DropdownMenuProps>()

// État du dropdown
const isOpen = ref(props.initialOpen || false)

// Fonction pour basculer l'état du dropdown
const toggleDropdown = (): void => {
  isOpen.value = !isOpen.value
}
</script>

<style scoped>
/* Animation du dropdown */
.dropdown-enter-active,
.dropdown-leave-active {
  transition: all 0.3s;
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  max-height: 0;
}

.dropdown-enter-to,
.dropdown-leave-from {
  opacity: 1;
  max-height: 300px;
}
</style>
