<template>
  <div class="cardContainer flex gap-2 items-center py-10">
    <!-- Icon + Title row -->
    <section class=" ">
      <div :class="['flex h-10 w-10 shrink-0 items-center justify-center rounded-lg', iconBgColor]">
        <slot name="icon">
          <span :class="['text-xl', iconColor]">{{ icon }}</span>
        </slot>
      </div>
    </section>

    <section class="space-y-0">
      <p class="text-sm font-normal text-muted-foreground">{{ title }}</p>
      <!-- Value -->
      <!-- <div class="text-clamp-sm font-semibold text-foreground"> -->
      <div class="text-[18px] font-semibold text-foreground">
        {{ value }}
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
interface UemoaStatCardProps {
  icon?: string
  iconBgColor?: string
  iconColor?: string
  value: string | number
  title: string
  description?: string
}

withDefaults(defineProps<UemoaStatCardProps>(), {
  iconBgColor: 'bg-primary-80',
  iconColor: 'text-primary-40',
  description: '',
})
</script>
