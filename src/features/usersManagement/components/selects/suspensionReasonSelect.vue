<template>
  <!-- v-model:open="open" -->
  <Field v-slot="{ componentField, errorMessage }" :name="name">
    <p class="text-sm text-black my-2">Motif de suspension</p>
    <div class="selectParent space-y-2">
      <Select v-model="modelValue" v-bind="componentField" v-model:open="open">
        <!-- <SelectTrigger class="min-w-[120px] max-w-[350px]  "> -->
        <SelectTrigger
          :class="[open ? 'ring-4 ring-primary-70 transition-all duration-300' : '', 'w-full ']"
        >
          <SelectValue placeholder="Motif" class="" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem value="fraude-suspectee">
              <div class="py-1"><span class="text-sm font-medium">Fraude suspectee</span></div>
            </SelectItem>
            <SelectItem value="documents-kyc-invalides">
              <div class="py-1">
                <span class="text-sm font-medium">Documents KYC invalides</span>
              </div>
            </SelectItem>
            <SelectItem value="activite-suspecte">
              <div class="py-1"><span class="text-sm font-medium">Activite suspecte</span></div>
            </SelectItem>
            <SelectItem value="demande-utilisateur">
              <div class="py-1">
                <span class="text-sm font-medium">Demande de l'utilisateur</span>
              </div>
            </SelectItem>
            <SelectItem value="exigence-reglementaire">
              <div class="py-1">
                <span class="text-sm font-medium">Exigence reglementaire</span>
              </div>
            </SelectItem>
            <SelectItem value="comptes-multiples-detectes">
              <div class="py-1">
                <span class="text-sm font-medium">Comptes multiples detectes</span>
              </div>
            </SelectItem>
            <SelectItem value="autre-motif">
              <div class="py-1"><span class="text-sm font-medium">Autre motif</span></div>
            </SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <div class="min-h-[20px] mt-2">
        <FadeInAnimation mode="out-in">
          <small
            v-if="errorMessage"
            class="app-form-item-error text-error-500 text-sm font-worksans font-normal"
          >
            {{ errorMessage }}
          </small>
          <div v-else></div>
        </FadeInAnimation>
      </div>
    </div>
  </Field>
</template>

<script setup lang="ts">
import FadeInAnimation from '@/shared/components/animations/fadeInAnimation.vue'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/ui/select'
import { Field } from 'vee-validate'
import { ref } from 'vue'

const open = ref(false)
const modelValue = defineModel({ type: String, required: true })

defineProps({
  name: {
    type: String,
    required: false,
    default: 'rejectReason',
  },
})
</script>
<style scoped></style>
