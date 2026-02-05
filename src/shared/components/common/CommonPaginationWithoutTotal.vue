<template>
  <section class="flex justify-between items-center gap-2">
    <Button
      @click="$emit('prevPage', currentPage - 1)"
      :disabled="currentPage === 1"
      class="h-10 p-2"
      variant="outline"
    >
      <div class="flex items-center gap-2">
        <!-- <ArrowLeft class="h-4 w-4" /> -->
        <svg
          width="16"
          height="12"
          viewBox="0 0 16 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M14.6668 6H1.3335M1.3335 6L6.3335 1M1.3335 6L6.3335 11"
            stroke="#666666"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>

        <span>Précédent</span>
      </div>
    </Button>

    <!-- :class="['min-w-12 h-10 p-0 border-none px-1', item.value === page ? '' : 'text-neutral-40']"
        :variant="item.value === page ? 'secondary' : 'outline'" -->
    <Button
      :class="['min-w-12 h-10 p-0 border-none px-1', 'text-neutral-40']"
      :variant="'secondary'"
    >
      {{ currentPage }}
    </Button>

    <Button
      @click="$emit('nextPage', currentPage + 1)"
      :disabled="!hasNext"
      class="h-10 p-2"
      variant="outline"
    >
      <div class="flex items-center gap-2">
        <span>Suivant</span>
        <!-- <ArrowRight class="h-4 w-4" /> -->
        <svg
          width="16"
          height="12"
          viewBox="0 0 16 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1.3335 6H14.6668M14.6668 6L9.66683 11M14.6668 6L9.66683 1"
            stroke="#666666"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>
    </Button>
  </section>
</template>
<script setup lang="ts">
import { useWindowSize } from '@vueuse/core'
import { computed } from 'vue'
import { Button } from '../ui/button'

// const currentPage = defineModel({ type: Number });

const emit = defineEmits(['nextPage', 'prevPage'])
const { width, height } = useWindowSize()

const isSm = computed(() => width.value <= 480)

defineProps({
  currentPage: {
    type: Number,
    default: 1,
  },
  itemsPerPage: {
    type: Number,
    default: 10,
  },
  hasNext: {
    type: Boolean,
    required: true,
  },
})
</script>
