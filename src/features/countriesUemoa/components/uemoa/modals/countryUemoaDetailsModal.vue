<template>
  <CommonModal v-model:open="open" background-color="bg-white">
    <template #trigger>
      <slot />
    </template>

    <template #title>
      <div class="flex items-center gap-2">
        <img
          v-if="country.flag"
          :src="country.flag"
          :alt="country.iso_code"
          class="w-7 h-5 rounded object-cover"
        />
        <span>{{ country.name }}</span>
      </div>
      <p class="text-sm font-normal text-muted-foreground mt-0.5">
        Informations détaillées du pays
      </p>
    </template>

    <template #content>
      <div class="px-6 pb-4 space-y-4">
        <!-- Code ISO + Capitale -->
        <div class="grid grid-cols-2 gap-3">
          <div class="cardContainer space-y-1">
            <p class="text-xs text-muted-foreground">Code ISO</p>
            <p class="font-semibold">{{ country.iso_code }}</p>
          </div>
          <div class="cardContainer space-y-1">
            <p class="text-xs text-muted-foreground">Capitale</p>
            <p class="font-semibold">{{ country.capitale ?? '—' }}</p>
          </div>
        </div>

        <!-- Devise + Indicatif -->
        <div class="grid grid-cols-2 gap-3">
          <div class="cardContainer space-y-1">
            <p class="text-xs text-muted-foreground">Devise</p>
            <p class="font-semibold">{{ country.devise ?? '—' }}</p>
            <p class="text-xs text-muted-foreground">{{ country.devise_name ?? '' }}</p>
          </div>
          <div class="cardContainer space-y-1">
            <p class="text-xs text-muted-foreground">Indicatif</p>
            <p class="font-semibold">+{{ country.code }}</p>
          </div>
        </div>

        <!-- Format téléphone -->
        <div class="cardContainer space-y-2">
          <p class="text-xs text-muted-foreground">Format téléphone</p>
          <div class="flex items-center gap-3">
            <span class="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
              {{ country.phonenumber_length }} chiffres
            </span>
            <span class="text-sm text-muted-foreground">
              Ex: +{{ country.code }} {{ 'X'.repeat(country.phonenumber_length) }}
            </span>
          </div>
        </div>

        <!-- Opérateurs -->
        <div class="cardContainer space-y-3">
          <p class="text-xs text-muted-foreground">
            Opérateurs Mobile Money ({{ country.operators.length }})
          </p>
          <div class="flex flex-wrap gap-2">
            <div
              v-for="op in country.operators"
              :key="op.id"
              class="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-white text-xs font-medium"
              :style="{ backgroundColor: op.color }"
            >
              <img
                v-if="op.logo"
                :src="op.logo"
                :alt="op.name"
                class="w-4 h-4 rounded-full object-cover bg-white"
                @error="($event.target as HTMLImageElement).style.display = 'none'"
              />
              {{ op.name }}
            </div>
          </div>
        </div>
      </div>
    </template>

    <template #footer>
      <div class="flex gap-2 px-6 py-4 w-full">
        <Button variant="outline" class="flex-1 py-[22px] rounded-lg" @click="open = false">
          Fermer
        </Button>
        <countryUemoaFormModal :country="country" mode="update" @saved="open = false">
          <Button class="flex-1 py-[22px] rounded-lg bg-primary gap-2">
            <Pencil class="w-4 h-4" />
            Modifier
          </Button>
        </countryUemoaFormModal>
      </div>
    </template>
  </CommonModal>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Pencil } from 'lucide-vue-next'
import { Button } from '@/shared/components/ui/button'
import CommonModal from '@/shared/components/common/commonModal.vue'
import countryUemoaFormModal from './countryUemoaFormContent.vue'
import type { CountryUemoaResponse } from '../../../services/countries-uemoa-type'

defineProps<{ country: CountryUemoaResponse }>()

const open = ref(false)
</script>
