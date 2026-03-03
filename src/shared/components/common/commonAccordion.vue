<template>
  <Accordion type="single" collapsible>
    <AccordionItem value="item-1" class="border-none">
      <AccordionTrigger class="py-1 text-xs hover:no-underline">
        {{ title }}
      </AccordionTrigger>
      <AccordionContent>
        <slot />
      </AccordionContent>
    </AccordionItem>
  </Accordion>
</template>

<script setup lang="ts">
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/shared/components/ui/accordion'

defineProps<{
  title: string
}>()
</script>
