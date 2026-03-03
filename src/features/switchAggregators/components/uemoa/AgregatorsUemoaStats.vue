<template>
  <div class="flex gap-4">
    <div class="cardContainer flex-1">
      <div class="flex items-center space-x-3">
        <div class="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
          <Layers class="w-5 h-5 text-emerald-500" />
        </div>
        <div>
          <p class="text-2xl font-bold text-emerald-500">{{ collectesActives }}</p>
          <p class="text-sm text-muted-foreground">Collectes actives</p>
        </div>
      </div>
    </div>

    <div class="cardContainer flex-1">
      <div class="flex items-center space-x-3">
        <div class="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
          <ArrowLeftRight class="w-5 h-5 text-blue-500" />
        </div>
        <div>
          <p class="text-2xl font-bold text-blue-500">{{ transfertsActifs }}</p>
          <p class="text-sm text-muted-foreground">Transferts actifs</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Layers, ArrowLeftRight } from 'lucide-vue-next'

defineProps({
  collectesActives: {
    type: Number,
    default: 0,
  },
  transfertsActifs: {
    type: Number,
    default: 0,
  },
})
</script>
