<template>
  <PhoneInput
    v-model="phoneNumber"
    no-use-browser-locale
    :auto-format="true"
    fetch-country
    class="flex"
    :country-code="countryCode"
    country-locale="en-EN"
    :ignored-countries="['AC']"
    @update="onPhoneUpdate"
  >
    <template #selector="{ inputValue, updateInputValue, countries }">
      <template v-if="disablePopover">
        <div class="flex gap-1 rounded-e-none rounded-s-lg border px-3 items-center">
          <FlagComponent :country="inputValue" />
        </div>
      </template>
      <Popover v-else v-model:open="open">
        <PopoverTrigger as-child>
          <Button variant="outline" class="flex gap-1 rounded-e-none rounded-s-lg px-3">
            <FlagComponent :country="inputValue" />
            <ChevronsUpDown class="-mr-2 h-4 w-4 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent class="w-[300px] p-0">
          <Command>
            <CommandInput placeholder="Search country..." />
            <CommandEmpty>No country found.</CommandEmpty>
            <CommandList>
              <CommandGroup>
                <CommandItem
                  v-for="option in countries"
                  :key="option.iso2"
                  :value="option.name"
                  class="gap-2"
                  @select="
                    () => {
                      updateInputValue(option.iso2)
                      open = false
                      focused = true
                    }
                  "
                >
                  <FlagComponent :country="option.iso2" />
                  <span class="flex-1 text-sm">
                    {{ option.name }}
                  </span>
                  <span class="text-sm text-foreground/50">
                    {{ option.dialCode }}
                  </span>
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </template>
    <template #input="{ inputValue, updateInputValue, placeholder }">
      <Input
        ref="phoneInput"
        class="rounded-e-lg rounded-s-none"
        type="text"
        :model-value="inputValue"
        :maxlength="maxLength"
        :placeholder="placeholder"
        @input="updateInputValue"
      />
    </template>
  </PhoneInput>
</template>

<script lang="ts" setup>
import { ref, computed, watch } from 'vue'
import PhoneInput from 'base-vue-phone-input'
import { getExampleNumber, type CountryCode as LPNCountryCode } from 'libphonenumber-js'
import examples from 'libphonenumber-js/examples.mobile.json'
import { useFocus } from '@vueuse/core'
import { ChevronsUpDown } from 'lucide-vue-next'
import { Button } from '@/shared/components/ui/button'
import { Input } from '@/shared/components/ui/input'
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/components/ui/popover'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/shared/components/ui/command'
import FlagComponent from './FlagComponent.vue'

// Props (si besoin)
interface Props {
  modelValue?: string
  countryCode?: string
  disablePopover?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  disablePopover: false,
})

// Emits
const emit = defineEmits<{
  'update:modelValue': [value: string]
  'update:nationalNumber': [value: string]
  'update:isValid': [value: boolean]
}>()

// State
const open = ref(false)
const phoneInput = ref<HTMLInputElement | null>(null)
const phoneNumber = ref(props.modelValue)
const { focused } = useFocus(phoneInput)
const currentCountryCode = ref<LPNCountryCode>()

// Max length déduit automatiquement du pays sélectionné
const maxLength = computed(() => {
  if (!currentCountryCode.value) return undefined
  const example = getExampleNumber(currentCountryCode.value, examples)
  if (!example) return undefined
  return example.formatNational().length
})

// Callback sur l'event update du PhoneInput
function onPhoneUpdate(results: {
  nationalNumber?: string
  countryCode?: LPNCountryCode
  isValid: boolean
}) {
  if (results.countryCode) {
    currentCountryCode.value = results.countryCode
  }
  if (results.nationalNumber !== undefined) {
    emit('update:nationalNumber', results.nationalNumber)
  }
  emit('update:isValid', results.isValid)
}

// Watch pour émettre les changements
watch(phoneNumber, (newValue: string) => {
  emit('update:modelValue', newValue)
})
</script>
