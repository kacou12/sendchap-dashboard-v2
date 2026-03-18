<template>
  <CommonModal v-model:open="open" :is-height-full="variants.length > 3">
    <template #trigger>
      <Button variant="outline" class="w-full text-sm gap-1.5 rounded-lg">
        Voir les variantes
        <ChevronRight :size="14" />
      </Button>
    </template>

    <template #title>
      <div class="flex items-center gap-2">
        <!-- Brand logo avatar -->
        <div
          class="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
          :style="{ backgroundColor: brand.brandColor }"
        >
          {{ brand.name.charAt(0) }}
        </div>
        <div>
          <p class="text-sm font-semibold leading-tight">{{ brand.name }} — Variantes</p>
          <p class="text-xs font-normal text-muted-foreground">
            {{ variants.length }} variante(s) configurée(s)
          </p>
        </div>
      </div>
    </template>

    <template #content>
      <div class="space-y-3 pt-1">
        <!-- Region tabs -->
        <div class="flex gap-2 flex-wrap">
          <button
            class="text-xs px-3 py-1.5 rounded-full font-medium transition-colors"
            :class="
              activeRegion === 'all'
                ? 'bg-primary text-white'
                : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
            "
            @click="activeRegion = 'all'"
          >
            Toutes les régions
          </button>
          <button
            v-for="country in uniqueCountries"
            :key="country"
            class="text-xs px-3 py-1.5 rounded-full font-medium transition-colors"
            :class="
              activeRegion === country
                ? 'bg-primary text-white'
                : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
            "
            @click="activeRegion = country"
          >
            {{ country }}
          </button>
        </div>

        <!-- Variants list -->
        <div v-if="filteredVariants.length" class="space-y-2">
          <div
            v-for="variant in filteredVariants"
            :key="variant.id"
            class="border border-neutral-100 rounded-xl p-3 space-y-2"
          >
            <!-- Row 1: name + status badges -->
            <div class="flex items-start justify-between gap-2">
              <div>
                <p class="text-sm font-medium leading-tight">{{ variant.name }}</p>
                <p class="text-xs text-muted-foreground mt-0.5">{{ variant.country }}</p>
              </div>
              <div class="flex items-center gap-1.5 flex-shrink-0">
                <span
                  class="text-xs font-medium px-2 py-0.5 rounded-full border"
                  :class="
                    variant.isActive
                      ? 'bg-green-50 text-green-600 border-green-200'
                      : 'bg-neutral-100 text-neutral-500 border-neutral-200'
                  "
                >
                  {{ variant.isActive ? 'Actif' : 'Inactif' }}
                </span>
                <span
                  v-if="variant.isVisibleOnApp"
                  class="flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border bg-blue-50 text-blue-600 border-blue-200"
                >
                  <Smartphone :size="10" />
                  App
                </span>
              </div>
            </div>

            <!-- Row 2: prices + action buttons -->
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2 text-xs text-muted-foreground flex-wrap">
                <span class="font-medium text-neutral-700">{{ variant.priceEur }} EUR</span>
                <span class="text-primary font-semibold">
                  {{ formatXof(variant.priceXof) }} XOF
                </span>
                <span class="text-neutral-500">marge: +{{ formatXof(variant.margin) }} XOF</span>
              </div>

              <!-- Actions -->
              <div class="flex items-center gap-1 flex-shrink-0">
                <!-- Toggle active/inactive -->
                <ConfirmModal
                  :confirm-text="
                    variant.isActive
                      ? `Désactiver la variante « ${variant.name} » ?`
                      : `Activer la variante « ${variant.name} » ?`
                  "
                  :confirm-handler="() => handleToggleActive(variant.id)"
                >
                  <button
                    class="p-1.5 rounded-md hover:bg-neutral-100 transition-colors"
                    :title="variant.isActive ? 'Désactiver' : 'Activer'"
                  >
                    <CircleX
                      v-if="variant.isActive"
                      :size="16"
                      class="text-orange-500"
                    />
                    <CircleDot v-else :size="16" class="text-green-500" />
                  </button>
                </ConfirmModal>

                <!-- Toggle mobile visibility -->
                <ConfirmModal
                  :confirm-text="
                    variant.isVisibleOnApp
                      ? `Masquer « ${variant.name} » sur l'application mobile ?`
                      : `Afficher « ${variant.name} » sur l'application mobile ?`
                  "
                  :confirm-handler="() => handleToggleVisibility(variant.id)"
                >
                  <button
                    class="p-1.5 rounded-md hover:bg-neutral-100 transition-colors"
                    :title="variant.isVisibleOnApp ? 'Masquer' : 'Afficher'"
                  >
                    <EyeOff v-if="variant.isVisibleOnApp" :size="16" class="text-neutral-400" />
                    <Eye v-else :size="16" class="text-neutral-400" />
                  </button>
                </ConfirmModal>

                <!-- Delete -->
                <ConfirmModal
                  :confirm-text="`Supprimer définitivement la variante « ${variant.name} » ?`"
                  :confirm-handler="() => handleDeleteVariant(variant.id)"
                >
                  <button
                    class="p-1.5 rounded-md hover:bg-red-50 transition-colors"
                    title="Supprimer"
                  >
                    <Trash2 :size="16" class="text-red-500" />
                  </button>
                </ConfirmModal>
              </div>
            </div>
          </div>
        </div>

        <div v-else class="py-8 text-center text-sm text-muted-foreground">
          Aucune variante pour cette région.
        </div>
      </div>
    </template>

    <template #footer>
      <div class="pb-4 w-full">
        <Button class="w-full text-sm rounded-lg" variant="outline" @click="open = false">
          Fermer
        </Button>
      </div>
    </template>
  </CommonModal>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { ChevronRight, CircleDot, CircleX, Eye, EyeOff, Smartphone, Trash2 } from 'lucide-vue-next'
import { Button } from '@/shared/components/ui/button'
import CommonModal from '@/shared/components/common/commonModal.vue'
import ConfirmModal from '@/shared/components/modals/confirmModal.vue'
import type { GiftCardBrand } from '../../services/gift-card-management-type'

const props = defineProps<{ brand: GiftCardBrand }>()
const emit = defineEmits<{
  'toggle-active': [variantId: string]
  'toggle-visibility': [variantId: string]
  'delete-variant': [variantId: string]
}>()

const open = ref(false)
const activeRegion = ref('all')

const variants = computed(() => props.brand.variants)

const uniqueCountries = computed(() => [...new Set(variants.value.map((v) => v.country))])

const filteredVariants = computed(() =>
  activeRegion.value === 'all'
    ? variants.value
    : variants.value.filter((v) => v.country === activeRegion.value),
)

const formatXof = (n: number) => new Intl.NumberFormat('fr-FR').format(n)

const handleToggleActive = async (variantId: string) => {
  emit('toggle-active', variantId)
}

const handleToggleVisibility = async (variantId: string) => {
  emit('toggle-visibility', variantId)
}

const handleDeleteVariant = async (variantId: string) => {
  emit('delete-variant', variantId)
}
</script>
