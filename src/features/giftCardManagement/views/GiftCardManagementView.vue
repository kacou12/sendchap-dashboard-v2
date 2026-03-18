<template>
  <div class="px-4 space-y-4">
    <!-- Header -->
    <header class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
      <section>
        <h1 class="text-xl font-bold font-merriweathersans">Cartes Cadeaux Digitales</h1>
        <p class="text-sm text-muted-foreground">Gerez votre catalogue de cartes cadeaux</p>
      </section>

      <section class="flex items-center gap-2">
        <!-- Search filter -->
        <div class="relative">
          <Search class="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Filtrer par type..."
            class="pl-8 pr-3 h-9 rounded-md border border-input bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 min-w-[180px]"
          />
        </div>

        <!-- Add button -->
        <CreateGiftCardModal @done="handleCreateBrand" />
      </section>
    </header>

    <!-- Stats cards -->
    <section>
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <UemoaStatsCard
          title="Types de cartes"
          :value="stats.totalBrands"
          icon-bg-color="bg-primary/10"
        >
          <template #icon><Layers :size="20" class="text-primary" /></template>
        </UemoaStatsCard>

        <UemoaStatsCard
          title="Variantes total"
          :value="stats.totalVariants"
          icon-bg-color="bg-blue-500/10"
        >
          <template #icon><Gift :size="20" class="text-blue-600" /></template>
        </UemoaStatsCard>
        <UemoaStatsCard
          title="Actives"
          :value="stats.activeVariants"
          icon-bg-color="bg-green-500/10"
        >
          <template #icon><CircleCheck :size="20" class="text-green-600" /></template>
        </UemoaStatsCard>
        <UemoaStatsCard
          title="Affichees mobile"
          :value="stats.mobileVariants"
          icon-bg-color="bg-orange-500/10"
        >
          <template #icon><Smartphone :size="20" class="text-orange-500" /></template>
        </UemoaStatsCard>
      </div>
    </section>

    <!-- Brand cards grid -->
    <section>
      <div
        v-if="filteredBrands.length"
        class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        <GiftCardBrandCard
          v-for="brand in filteredBrands"
          :key="brand.id"
          :brand="brand"
          @toggle-active="(variantId) => handleToggleActive(brand.id, variantId)"
          @toggle-visibility="(variantId) => handleToggleVisibility(brand.id, variantId)"
          @delete-variant="(variantId) => handleDeleteVariant(brand.id, variantId)"
        />
      </div>

      <div v-else class="py-16 text-center text-sm text-muted-foreground">
        Aucune carte cadeaux trouvée.
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { CircleCheck, Gift, Layers, Search, Smartphone } from 'lucide-vue-next'
import UemoaStatsCard from '@/shared/components/common/v2/uemoa/stats/uemoaStatsCard.vue'
import { MOCK_GIFT_CARD_BRANDS } from '../mocks/gift-card-management-mock'
import type { CreateGiftCardForm, GiftCardBrand } from '../services/gift-card-management-type'
import GiftCardBrandCard from '../components/GiftCardBrandCard.vue'
import CreateGiftCardModal from '../components/modals/CreateGiftCardModal.vue'

// --- State ---
const brands = reactive<GiftCardBrand[]>(
  MOCK_GIFT_CARD_BRANDS.map((b) => ({ ...b, variants: b.variants.map((v) => ({ ...v })) })),
)
const searchQuery = ref('')

// --- Filtered brands ---
const filteredBrands = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return brands
  return brands.filter(
    (b) => b.name.toLowerCase().includes(q) || b.category.toLowerCase().includes(q),
  )
})

// --- Stats ---
const stats = computed(() => ({
  totalBrands: brands.length,
  totalVariants: brands.reduce((sum, b) => sum + b.variants.length, 0),
  activeVariants: brands.reduce((sum, b) => sum + b.variants.filter((v) => v.isActive).length, 0),
  mobileVariants: brands.reduce(
    (sum, b) => sum + b.variants.filter((v) => v.isVisibleOnApp).length,
    0,
  ),
}))

// --- Handlers ---
const handleCreateBrand = (form: CreateGiftCardForm) => {
  brands.push({
    id: `brand-${Date.now()}`,
    name: form.name,
    category: '',
    brandColor: '#8B5CF6',
    region: form.region,
    variants: [],
  })
}

const handleToggleActive = (brandId: string, variantId: string) => {
  const brand = brands.find((b) => b.id === brandId)
  if (!brand) return
  const variant = brand.variants.find((v) => v.id === variantId)
  if (variant) variant.isActive = !variant.isActive
}

const handleToggleVisibility = (brandId: string, variantId: string) => {
  const brand = brands.find((b) => b.id === brandId)
  if (!brand) return
  const variant = brand.variants.find((v) => v.id === variantId)
  if (variant) variant.isVisibleOnApp = !variant.isVisibleOnApp
}

const handleDeleteVariant = (brandId: string, variantId: string) => {
  const brand = brands.find((b) => b.id === brandId)
  if (!brand) return
  const idx = brand.variants.findIndex((v) => v.id === variantId)
  if (idx !== -1) brand.variants.splice(idx, 1)
}
</script>
