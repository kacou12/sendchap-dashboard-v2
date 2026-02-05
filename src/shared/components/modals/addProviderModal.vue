<template>
  <CommonModal
    :handle-submit="onSubmit"
    :is-height-full="true"
    backgroud-color="bg-white"
    v-model:open="open"
    :showDivider="false"
  >
    <template #trigger>
      <CommonButton
        type="default"
        @action="console.log('wapiti')"
        title="Ajouter un provider"
      ></CommonButton>
    </template>

    <template #title>
      <span>Nouveau provider</span>
    </template>
    <template #content>
      <div class="space-y-3">
        <!-- First section  -->
        <section class="space-y-2">
          <p class="text-sm text-neutral-20"></p>
          <InputField
            type="title"
            id="title"
            name="name"
            placeholder="nom du provider"
            v-model="providerState.name"
            class=""
          />
        </section>

        <section class="space-y-2">
          <p class="text-sm text-neutral-20">Lien de l'image du provider</p>
          <InputField name="image_url" v-model="providerState.image_url" placeholder="http://..." />
        </section>

        <section class="space-y-2">
          <p class="text-sm text-neutral-20">Choix des aggregateurs de collecte (cash out)</p>
          <multiSelectField
            name="cashout_issuer_used"
            v-if="isFetched"
            v-model="providerState.cashout_issuer_used!"
            :options="
              issuersData!.items.map((issuer) => ({ label: issuer.name, value: issuer.id }))
            "
            placeholder="Choix des aggregateurs"
            :animation="0.5"
            :max-count="2"
            variant="default"
          >
          </multiSelectField>
        </section>

        <section class="space-y-2">
          <p class="text-sm text-neutral-20">
            Choix des aggregateurs de transfert d'argent (cash in)
          </p>
          <MultiSelectField
            name="cashin_issuer_used"
            v-if="isFetched"
            v-model="providerState.cashin_issuer_used!"
            :options="
              issuersData!.items.map((issuer) => ({ label: issuer.name, value: issuer.id }))
            "
            placeholder="Choix des aggregateurs"
            :animation="0.5"
            :max-count="2"
            variant="default"
          >
          </MultiSelectField>
        </section>
        <div class="flex items-center justify-between">
          <section class="space-y-1">
            <p class="flex-1 text-neutral-20 text-sm">Disponiblité airtime</p>

            <div class="flex gap-3 w-full max-w-[512px] relative">
              <CommonSwitch v-model="providerState.airtime_enabled"></CommonSwitch>
            </div>
          </section>
          <section class="space-y-1">
            <p class="flex-1 text-neutral-20 text-sm">Disponiblité transfert d'argent</p>

            <div class="flex gap-3 w-full max-w-[512px] relative">
              <CommonSwitch v-model="providerState.money_transfer_enabled"></CommonSwitch>
            </div>
          </section>
        </div>

        <section class="space-y-2">
          <p class="text-sm text-neutral-20">Type de validation</p>
          <SelectField
            name="validation_type"
            v-model="providerState.validation_type!"
            border-color="border-neutral-60"
            default-width="w-full"
            class="w-full"
            title="Type de validation"
            :elements="[
              { name: 'Link', value: 'link' },
              { name: 'OTP', value: 'otp' },
              { name: 'USSD', value: 'ussd' },
              { name: 'IN APP', value: 'in_app' },
            ]"
          >
          </SelectField>
        </section>

        <section class="space-y-2">
          <p class="text-sm text-neutral-20">Instructions</p>
          <InputField name="instruction" v-model="providerState.instruction" placeholder="#150# " />
        </section>

        <section class="space-y-2" v-if="providerState.validation_type != 'in_app'">
          <p class="text-sm text-neutral-20">longueur de l'otp</p>
          <InputField
            name="otp_length"
            type="number"
            v-model="providerState.otp_length"
            placeholder="4"
          />
        </section>
        <section class="space-y-2">
          <p class="text-sm text-neutral-20">Extras</p>

          <ManageProviderExtras @update:items="updateItems" :extras="providerState.extra" />
        </section>

        <section class="space-y-1">
          <p class="flex-1 text-neutral-20 text-sm">Remittance</p>

          <div class="flex gap-3 w-full max-w-[512px] relative">
            <CommonSwitch v-model="providerState.remittance"></CommonSwitch>
          </div>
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
          type="submit"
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
import CommonButton from '@/components/buttons/commonButton.vue'
import CommonModal from '@/shared/components/common/commonModal.vue'
import { Button } from '@/shared/components/ui/button'
import { useCreateProviderMutation } from '@/composables/queries/useProviderQueries'
import type { ProviderRequest } from '@/services/providers/provider-type'
import { useCountryStore } from '@/features/countries/stores/useCountryStore'
import { storeToRefs } from 'pinia'
import { ref } from 'vue'
import { useToast } from 'vue-toastification'
import CommonSelect from '../common/commonSelect.vue'
import ManageProviderExtras from '../main/providers/manageProviderExtras.vue'
import CommonMultiselect from '../common/commonMultiselect.vue'
import { useIssuersFiltersQuery } from '@/composables/queries/useIssuerQueries'
import CommonSwitch from '../common/commonSwitch.vue'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { providerSchema } from '@/services/providers/provider-schema'
import InputField from '../vee-validate/InputField.vue'
import MultiSelectField from '../vee-validate/multiSelectField.vue'
import SelectField from '../vee-validate/selectField.vue'

const open = ref(false)
const toast = useToast()
const { currentCountry } = storeToRefs(useCountryStore())

const { mutateAsync: createProvider } = useCreateProviderMutation()

const { data: issuersData, isFetched } = useIssuersFiltersQuery(100)

const updateItems = (items: string[]) => {
  providerState.value.extra = items
}

const { handleSubmit, resetForm } = useForm({
  validationSchema: toTypedSchema(providerSchema),
})

const providerState = ref<ProviderRequest>({
  country_id: '',
  image_url: '',
  name: '',
  extra: [],
  instruction: '',
  validation_type: undefined,
  cashin_issuer_used: [],
  cashout_issuer_used: [],
  otp_length: undefined,
  airtime_enabled: false,
  money_transfer_enabled: false,
})

const createProviderHandler = async () => {
  const payload = { ...providerState.value }
  payload.country_id = currentCountry.value!.id
  if (payload.otp_length != undefined) {
    payload.otp_length = Number(payload.otp_length)
  }

  await createProvider(payload)
  providerState.value = {
    country_id: '',
    image_url: '',
    name: '',
    extra: [],
    instruction: '',
    validation_type: undefined,
    airtime_enabled: false,
    money_transfer_enabled: false,
  }
  open.value = false
  toast.success('La notification a bien été ajoutée')
}

const onSubmit = handleSubmit(async ({}) => {
  await createProviderHandler()
  resetForm()
})
</script>
