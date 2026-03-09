<template>
  <section v-if="exportLine.status === 'completed' && exportLine.total_rows === 0">
    <div class="w-8 h-11"></div>
  </section>
  <section v-else>
    <FadeInAnimation mode="out-in">
      <a
        v-if="exportLine.status === 'completed'"
        :href="exportLine.download_url ?? ''"
        target="_blank"
        :download="exportLine.filename"
        class="group"
      >
        <CustomButton type="ghost" class="group">
          <Download class="mr-2 text-primary-50 group-hover:text-primary-50 transition-colors" />
        </CustomButton>
      </a>
      <img
        v-else-if="exportLine.status === 'processing'"
        :src="reloadIcon"
        alt="refresh"
        class="w-8 h-8"
      />
    </FadeInAnimation>
  </section>
</template>

<script setup lang="ts">
import FadeInAnimation from '@/shared/components/animations/fadeInAnimation.vue'
import CustomButton from '@/shared/components/buttons/customButton.vue'
import { Download } from 'lucide-vue-next'
import type { ExportLine } from '../../services/export-type'

defineProps<{
  exportLine: ExportLine
}>()

const reloadIcon = new URL('/src/assets/reload.gif', import.meta.url).href
</script>
