<template>
  <!-- v-model:open="open" -->
  <!-- <div class="bg-purple-400"> -->

  <Select v-model="currentSelected">
    <!-- <SelectTrigger class="min-w-[120px] max-w-[350px]  "> -->
    <SelectTrigger
      class="space-x-1"
      :class="[
        `${borderColor}`,
        open ? 'ring-4 ring-primary-70 transition-all duration-300' : '',
        `${defaultWidth}`,
      ]"
    >
      <slot name="icon"></slot>
      <SelectValue :placeholder="title" class="text-[#525866]"> </SelectValue>
    </SelectTrigger>
    <SelectContent>
      <SelectGroup>
        <!-- <SelectItem v-for="element in elements" :key="element.name" :value="element.value.toString()">
                    <div class=' py-1'> <span class="text-sm font-medium"> {{ element.name }} </span>
                    </div>
                </SelectItem> -->

        <SelectItem v-for="element in elements" :key="element?.id" :value="element!.id">
          <div class="py-1 flex items-center gap-2">
            <div class="flex items-center justify-center">
              <!-- <country-flag class="w-fit h-fit" :country=''
                            size='small'></country-flag> -->
              <img
                :src="`https://flagcdn.com/16x12/${element?.iso_code.toLowerCase()}.png`"
                alt=""
              />
            </div>

            <span class="text-sm font-medium"> {{ element?.name }} </span>
          </div>
        </SelectItem>
      </SelectGroup>
    </SelectContent>
  </Select>
  <!-- </div> -->
</template>
<script setup lang="ts">
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/ui/select'
import { ref, type PropType } from 'vue'
const open = ref(false)

const currentSelected = defineModel({ type: String })

defineProps({
  title: {
    type: String,
    required: true,
  },
  elements: {
    type: Array as PropType<{ name: string; value: string; iso_code: string; id: string }[]>,
    required: true,
  },
  defaultWidth: {
    type: String as PropType<'w-fit' | 'w-full'>,
    required: false,
    default: 'w-fit',
  },
  borderColor: {
    type: String as PropType<'border-neutral-60' | 'border-input'>,
    required: false,
    default: 'border-input',
  },
})
</script>
