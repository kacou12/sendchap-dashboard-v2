<template>
  <CommonModal backgroud-color="bg-white" v-model:open="open" :showDivider="false">
    <template #trigger>
      <CommonButton
        type="default"
        @action="console.log('wapiti')"
        title="Ajouter un pays"
      ></CommonButton>
    </template>

    <template #title>
      <span>Nouveau pays</span>
    </template>
    <template #content>
      <div class="space-y-3">
        <!-- First section  -->
        <section class="space-y-2">
          <p class="text-sm text-neutral-20"></p>
          <Input
            type="title"
            id="title"
            placeholder="nom du pays"
            v-model="countryState.name"
            class=""
            required
          />
        </section>

        <section class="space-y-2">
          <p class="text-sm text-neutral-20">code du pays</p>
          <Input v-model="countryState.code" placeholder="225" />
        </section>
        <section class="space-y-2">
          <p class="text-sm text-neutral-20">iso code du pays</p>
          <Input v-model="countryState.iso_code" placeholder="CI" />
        </section>
        <section class="space-y-2">
          <p class="text-sm text-neutral-20">Longueur du number de téléphone</p>
          <Input v-model.number="countryState.phonenumber_length" placeholder="10" />
        </section>
      </div>
    </template>

    <template #footer>
      <div class="flex gap-2 px-6 py-5 w-full">
        <Button
          class="flex-1 text-sm rounded-lg font-medium"
          variant="outline"
          @click="open = false"
        >
          Annuler
        </Button>
        <Button
          @click.once="createCountryHandler"
          class="flex-1 text-sm rounded-lg bg-primary font-normal"
          variant="default"
        >
          Créer maintenant
        </Button>
      </div>
    </template>
  </CommonModal>
</template>
<script setup lang="ts">
import CommonButton from '@/shared/components/buttons/commonButton.vue'
import CommonModal from '@/shared/components/common/commonModal.vue'
import { Button } from '@/shared/components/ui/button'
import Input from '@/shared/components/ui/input/Input.vue'
import { useCreateCountryMutation } from '@/features/countries/composables/useCountryQueries'
import { useCountryStore } from '@/features/countries/stores/useCountryStore'
import type { CountryRequest } from '@/features/countries/services/countries-type'
import { storeToRefs } from 'pinia'
import { ref } from 'vue'
import { useToast } from 'vue-toastification'

const open = ref(false)
const toast = useToast()
const { currentCountry } = storeToRefs(useCountryStore())

const { mutateAsync: createCountry } = useCreateCountryMutation()

const countryState = ref<CountryRequest>({
  code: '',
  iso_code: '',
  name: '',
  phonenumber_length: 0,
})

const createCountryHandler = async () => {
  const payload = { ...countryState.value }
  // payload.country_id = currentCountry.value!.id;

  await createCountry(payload)
  countryState.value = {
    code: '',
    iso_code: '',
    name: '',
    phonenumber_length: 0,
  }
  open.value = false
  toast.success('Le pays a bien été ajouté')
}
</script>
