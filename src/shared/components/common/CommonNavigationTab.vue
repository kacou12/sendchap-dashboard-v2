<script setup lang="ts">
import { ref, watch, nextTick, type ComponentPublicInstance, type PropType } from 'vue'

interface Tab {
  id: string
  name: string
}

defineProps({
  tabs: {
    type: Array as PropType<Tab[]>,
    required: true,
  },
  alignement: {
    type: String as PropType<'left' | 'center' | 'right'>,
    default: 'center',
  },
})

const tabsRef = ref<(HTMLElement | null)[]>([])
const activeTabIndex = ref<number | null>(0)
const tabUnderlineWidth = ref(0)
const tabUnderlineLeft = ref(0)

const setTabPosition = () => {
  if (activeTabIndex.value === null) return

  const currentTab = tabsRef.value[activeTabIndex.value]
  if (currentTab) {
    tabUnderlineLeft.value = currentTab.offsetLeft
    tabUnderlineWidth.value = currentTab.clientWidth
  }
}

watch(
  activeTabIndex,
  () => {
    nextTick(() => {
      setTabPosition()
    })
  },
  { immediate: true },
)

const setTabRef = (el: Element | ComponentPublicInstance | null, index: number) => {
  tabsRef.value[index] = el as HTMLElement | null
}
</script>

<template>
  <div class="py-5">
    <!-- header tab -->
    <div :style="{ justifyContent: alignement, display: 'flex' }">
      <section
        class="flew-row relative flex h-12 rounded-xl bg-neutral-80 px-2 backdrop-blur-sm w-fit mb-5"
      >
        <span
          class="absolute bottom-0 top-0 -z-10 flex overflow-hidden rounded-xl py-2 transition-all duration-300"
          :style="{ left: `${tabUnderlineLeft}px`, width: `${tabUnderlineWidth}px` }"
        >
          <span class="h-full w-full rounded-lg bg-white shadow border border-b-primary-50" />
        </span>

        <button
          v-for="(tab, index) in tabs"
          :key="index"
          :ref="(el) => setTabRef(el, index)"
          :class="[
            'my-auto cursor-pointer select-none rounded-full px-4 text-center ',
            activeTabIndex === index ? 'text-neutral-10 ' : 'hover:text-neutral-10 text-neutral-30',
          ]"
          @click="activeTabIndex = index"
        >
          {{ tab.name }}
        </button>
      </section>
    </div>
    <!-- header contents  -->
    <section>
      <div v-for="(tab, index) in tabs" :key="index">
        <template v-if="activeTabIndex === index">
          <slot :name="tab.id"></slot>
        </template>
      </div>
    </section>
  </div>
</template>
