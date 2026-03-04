<template>
  <div>
    <DialogHeader
      class="flex flex-row justify-between bg-[url('/src/assets/images/hexagone.png')] items-center border-neutral-200"
    >
      <div class="flex items-center gap-2">
        <img v-if="country.flag" :src="country.flag" :alt="country.iso_code" class="w-7 h-5" />
        <span>{{ country.name }}</span>
      </div>

      <DialogClose
        class="w-fit rounded-sm opacity-70 transition-opacity hover:opacity-100 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
      >
        <!-- <X class="w-4 h-4" />
                        <span class="sr-only">Close</span> -->
        <CloseIcon></CloseIcon>
      </DialogClose>
    </DialogHeader>

    <!-- content -->
    <section>
      <p class="text-sm font-normal text-muted-foreground mt-5 mb-8">
        Informations détaillées du pays
      </p>
      <div class="pb-4 space-y-4">
        <!-- Code ISO + Capitale -->
        <section class="grid grid-cols-2 gap-3">
          <div class="bg-secondary p-3 rounded-xl">
            <p class="text-xs text-muted-foreground">Code ISO</p>
            <p class="font-semibold">{{ country.iso_code }}</p>
          </div>
          <div class="bg-secondary p-3 rounded-xl">
            <p class="text-xs text-muted-foreground">Capitale</p>
            <p class="font-semibold">{{ country.capitale ?? '—' }}</p>
          </div>
        </section>

        <!-- Devise + Indicatif -->
        <section class="grid grid-cols-2 gap-3">
          <div class="bg-secondary p-3 rounded-xl space-y-1">
            <p class="text-xs text-muted-foreground">Devise</p>
            <p class="font-semibold">{{ country.devise ?? '—' }}</p>
            <p class="text-xs text-muted-foreground">{{ country.devise_name ?? '' }}</p>
          </div>
          <div class="bg-secondary p-3 rounded-xl space-y-1">
            <p class="text-xs text-muted-foreground">Indicatif</p>
            <p class="font-semibold">+{{ country.code }}</p>
          </div>
        </section>

        <!-- Format téléphone -->
        <section class="bg-secondary p-3 rounded-xl space-y-2">
          <p class="text-xs text-muted-foreground">Format téléphone</p>
          <div class="flex items-center gap-3">
            <span class="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
              {{ country.phonenumber_length }} chiffres
            </span>
            <span class="text-sm text-muted-foreground">
              Ex: +{{ country.code }} {{ 'X'.repeat(country.phonenumber_length) }}
            </span>
          </div>
        </section>

        <!-- Opérateurs -->
        <section class="bg-secondary p-3 rounded-xl space-y-3">
          <p class="text-xs text-muted-foreground">
            Opérateurs Mobile Money ({{ country.operators.length }})
          </p>
          <div class="flex flex-wrap gap-2">
            <div
              v-for="op in country.operators"
              :key="op.id"
              class="flex items-center gap-1.5 px-3 py-1 rounded-full text-white text-xs font-medium"
              :style="{ backgroundColor: op.color }"
            >
              <div class="w-4 h-4 bg-white rounded-full">
                <img
                  v-if="op.logo"
                  :src="op.logo"
                  :alt="op.name"
                  class="w-4 h-4 object-cover"
                  @error="($event.target as HTMLImageElement).style.display = 'none'"
                />
              </div>
              {{ op.name }}
            </div>
          </div>
        </section>
      </div>
    </section>

    <!-- footer -->
    <section>
      <div class="flex gap-2 py-4 items-center justify-end">
        <Button variant="outline" class="rounded-lg" @click="open = false"> Fermer </Button>
        <CountryUemoaFormModal :country="country" mode="update" @saved="open = false">
          <Button class="rounded-lg bg-primary gap-2">
            <Pencil class="w-4 h-4" />
            Modifier
          </Button>
        </CountryUemoaFormModal>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { Button } from '@/shared/components/ui/button'
import DialogHeader from '@/shared/components/ui/dialog/DialogHeader.vue'
import { Pencil } from 'lucide-vue-next'
import { ref } from 'vue'
import type { CountryUemoaResponse } from '../../../services/countries-uemoa-type'
import CountryUemoaFormModal from './countryUemoaAddFormModal.vue'
import DialogClose from '@/shared/components/ui/dialog/DialogClose.vue'
import CloseIcon from '@/shared/components/svg/closeIcon.vue'

defineProps<{ country: CountryUemoaResponse }>()

const open = ref(false)
</script>
