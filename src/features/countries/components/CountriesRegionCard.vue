<template>
  <div
    class="bg-white rounded-2xl border border-neutral-200 p-5 flex flex-col gap-3 cursor-pointer hover:border-primary/30 hover:shadow-sm transition-all"
    @click="$emit('click')"
  >
    <section class="flex items-center gap-3">
      <!-- Icon -->
      <div :class="['w-10 h-10 rounded-xl flex items-center justify-center', iconBg]">
        <slot name="icon" />
      </div>

      <!-- Name + subtitle -->
      <div>
        <h2 class="text-base font-bold">{{ label }}</h2>
        <p :class="['text-xs font-medium', subtitleClass]">{{ subtitle }}</p>
      </div>
    </section>

    <!-- Description -->
    <p class="text-xs text-muted-foreground leading-relaxed">{{ description }}</p>

    <!-- Flags -->
    <div class="flex flex-wrap gap-0.5 text-lg">
      <span v-for="flag in flags" :key="flag">{{ flag }}</span>
    </div>

    <!-- Features -->
    <ul class="space-y-1">
      <li
        v-for="feature in features"
        :key="feature"
        :class="['flex items-start gap-1.5 text-xs', bulletClass]"
      >
        <span class="mt-0.5 shrink-0">•</span>
        <span>{{ feature }}</span>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
interface Props {
  label: string
  subtitle: string
  subtitleClass?: string
  description: string
  flags: string[]
  features: string[]
  iconBg?: string
  bulletClass?: string
}

withDefaults(defineProps<Props>(), {
  subtitleClass: 'text-primary',
  iconBg: 'bg-primary/10',
  bulletClass: 'text-primary',
})

defineEmits<{ click: [] }>()
</script>
