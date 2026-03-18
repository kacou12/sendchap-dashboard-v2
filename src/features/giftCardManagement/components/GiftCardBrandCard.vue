<template>
  <div class="rounded-2xl border shadow-sm bg-card transition-shadow overflow-hidden">
    <!-- Brand color bar -->
    <div class="h-1 w-full mt-5" :style="{ backgroundColor: brand.brandColor }"></div>
    <div class="p-4 space-y-3">
      <!-- Logo + Name + Category -->
      <section class="flex items-center gap-3">
        <div
          class="w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0"
          :style="{ backgroundColor: brand.brandColor }"
        >
          {{ brand.name.charAt(0) }}
        </div>
        <div>
          <h3 class="font-semibold text-sm leading-tight">{{ brand.name }}</h3>
          <span
            v-if="brand.category"
            class="inline-block mt-0.5 text-xs font-medium px-2 py-0.5 rounded-full"
            :class="categoryStyle"
          >
            {{ brand.category }}
          </span>
        </div>
      </section>

      <!-- Stats -->
      <section class="grid grid-cols-2 gap-2">
        <div class="bg-muted/60 rounded-lg p-2 text-center">
          <div class="text-base font-bold">{{ brand.variants.length }}</div>
          <div class="text-xs text-muted-foreground">variante(s)</div>
        </div>
        <div class="bg-muted/60 rounded-lg p-2 text-center">
          <div class="text-base font-bold">{{ activeCount }}</div>
          <div class="text-xs text-muted-foreground">active(s)</div>
        </div>
      </section>

      <!-- Price range -->
      <section class="flex justify-between items-center text-xs">
        <span class="text-muted-foreground font-light">Prix XOF</span>
        <span class="font-semibold">{{ priceRange }}</span>
      </section>

      <!-- Mobile visibility -->
      <div class="flex items-center gap-1.5 text-sm">
        <Smartphone
          class="w-4 h-4 flex-shrink-0"
          :class="mobileCount > 0 ? 'text-primary' : 'text-neutral-300'"
        />
        <span class="text-muted-foreground">{{ mobileCount }} sur mobile</span>
      </div>

      <!-- Variants modal trigger -->
      <GiftCardVariantsModal
        :brand="brand"
        @toggle-active="$emit('toggle-active', $event)"
        @toggle-visibility="$emit('toggle-visibility', $event)"
        @delete-variant="$emit('delete-variant', $event)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Smartphone } from 'lucide-vue-next'
import { CATEGORY_STYLE_MAP } from '../services/gift-card-management-constants'
import type { GiftCardBrand } from '../services/gift-card-management-type'
import GiftCardVariantsModal from './modals/GiftCardVariantsModal.vue'

const props = defineProps<{ brand: GiftCardBrand }>()
defineEmits<{
  'toggle-active': [variantId: string]
  'toggle-visibility': [variantId: string]
  'delete-variant': [variantId: string]
}>()

const activeCount = computed(() => props.brand.variants.filter((v) => v.isActive).length)

const mobileCount = computed(() => props.brand.variants.filter((v) => v.isVisibleOnApp).length)

const priceRange = computed(() => {
  if (!props.brand.variants.length) return '—'
  const prices = props.brand.variants.map((v) => v.priceXof)
  const min = Math.min(...prices)
  const max = Math.max(...prices)
  const fmt = (n: number) => new Intl.NumberFormat('fr-FR').format(n)
  return min === max ? fmt(min) : `${fmt(min)} – ${fmt(max)}`
})

const categoryStyle = computed(
  () => CATEGORY_STYLE_MAP[props.brand.category] ?? 'bg-neutral-100 text-neutral-600',
)
</script>
