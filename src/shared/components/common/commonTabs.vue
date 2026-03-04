<template>
  <div>
    <section
      class="bg-gray-100 rounded-lg border border-gray-200"
      :class="[fullWidth ? 'w-full' : 'w-fit', alignClass]"
    >
      <div class="relative">
        <!-- Liste des tabs -->
        <div ref="tabsList" class="flex py-1 pl-2 pr-1 space-x-1 bg-gray-100 rounded-lg flex-wrap">
          <button
            v-for="(tab, index) in tabs"
            :key="tab.id"
            @click="switchTab(tab.id, index)"
            class="relative flex-1 whitespace-nowrap z-20 px-3 py-1.5 text-sm transition-all duration-200 rounded-md"
            :class="[
              activeTab === tab.id
                ? mode === 'full-color'
                  ? 'text-white'
                  : 'text-gray-900'
                : 'text-gray-600 hover:text-gray-900',
            ]"
          >
            <div class="flex items-center gap-1">
              <slot :name="`icon-${tab.id}`"></slot>
              {{ tab.label }}
            </div>
          </button>

          <!-- Indicateur animé — masqué quand aucun onglet n'est actif (activeTab null / '') -->
          <div
            ref="indicator"
            class="z-10 absolute inset-y-1 rounded-md transition-all duration-200 ease-out"
            :class="[
              mode === 'full-color'
                ? 'bg-primary'
                : 'bg-white border-b border-b-primary-60 border border-gray-200',
              { 'opacity-0': !activeTab },
            ]"
          />
        </div>
      </div>
    </section>

    <!-- Slots conditionnels avec transition slide-x -->
    <section class="relative overflow-hidden">
      <Transition :name="slideDirection" v-for="(tab, index) in tabs" :key="index">
        <div v-show="activeTab == tab.id">
          <slot :name="tab.id"></slot>
        </div>
      </Transition>
    </section>
  </div>
</template>
<script setup lang="ts">
import type { Tab } from '@/core/interfaces/global.interface'
import { computed, onMounted, ref, type PropType } from 'vue'

const { tabs, fullWidth, align, mode } = defineProps({
  tabs: {
    type: Array as PropType<Tab[]>,
    required: true,
  },
  fullWidth: {
    type: Boolean,
    default: true,
  },
  align: {
    type: String as PropType<'left' | 'center' | 'right'>,
    default: 'left',
  },
  mode: {
    type: String as PropType<'default' | 'full-color'>,
    default: 'default',
  },
})

const alignClass = computed(() => {
  const classes: Record<string, string> = {
    left: 'mr-auto',
    center: 'mx-auto',
    right: 'ml-auto',
  }
  return classes[align] ?? 'mr-auto'
})

// const show = ref<String>('today');

// const activeTab = ref<string>(tabs[0]!.id)

const activeTab = defineModel<string | null>('activeTab')
const indicator = ref<HTMLElement | null>(null)
const tabsList = ref<HTMLElement | null>(null)
const slideDirection = ref<'slide-left' | 'slide-right'>('slide-right')
const previousIndex = ref(0)

const updateIndicator = (index: number) => {
  if (!tabsList.value || !indicator.value) return

  const tabElement = tabsList.value.children[index] as HTMLElement
  const tabPosition = tabElement.offsetLeft
  const tabWidth = tabElement.offsetWidth

  indicator.value.style.transform = `translateX(${tabPosition - 8}px)`
  indicator.value.style.width = `${tabWidth}px`
}

const switchTab = (id: string, index: number) => {
  slideDirection.value = index > previousIndex.value ? 'slide-right' : 'slide-left'
  previousIndex.value = index
  activeTab.value = id
  updateIndicator(index)
}

const navigate = (e: any) => {
  if (e.target.dataset.show) {
    e.preventDefault()
  }
}

onMounted(() => {
  // Seulement si aucune valeur n'a été fournie (undefined) → défaut sur le premier onglet
  // null ou '' = aucun onglet actif intentionnel → on ne touche pas
  if (activeTab.value === undefined) {
    activeTab.value = tabs[0]!.id
  }
  updateIndicator(0)
})
</script>

<style scoped>
.section {
  padding: 2em 0;
}

/* Slide right (vers tab suivant) */
.slide-right-enter-active,
.slide-right-leave-active {
  transition:
    transform 0.3s ease,
    opacity 0.3s ease;
}

.slide-right-enter-from {
  transform: translateX(30px);
  opacity: 0;
}

.slide-right-leave-to {
  transform: translateX(-30px);
  opacity: 0;
  position: absolute;
  inset: 0;
}

/* Slide left (vers tab précédent) */
.slide-left-enter-active,
.slide-left-leave-active {
  transition:
    transform 0.3s ease,
    opacity 0.3s ease;
}

.slide-left-enter-from {
  transform: translateX(-30px);
  opacity: 0;
}

.slide-left-leave-to {
  transform: translateX(30px);
  opacity: 0;
  position: absolute;
  inset: 0;
}
</style>
