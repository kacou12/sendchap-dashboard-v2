<template>
  <div class="">
    <section class="flex flex-col md:flex-row md:justify-between md:items-center">
      <h2 class="font-bold font-merriweathersans text-sm md:text-xl">Paramètre des actions</h2>
      <div class="my-4 md:my-0">
        <CommonButton
          v-if="
            hasActionPermission({
              v1_object: ProviderServiceAvailibilityRouteApi.default,
              v2_action: 'PUT',
            })
          "
          @click="updateCurrentServiceProviderHandler"
          round-size="xl"
          class="h-[44px]"
          type="default"
          title="Mettre à jours les paramètres"
        >
        </CommonButton>
      </div>
    </section>

    <div class="flex flex-col md:flex-row gap-5 2xl:gap-10 my-5">
      <!-- Transfert d'argent (seul pour remittance - pas de collecte) -->
      <section
        class="flex-1 bg-white p-4 rounded-lg shadow border border-neutral-70 flex flex-col gap-6"
      >
        <article>
          <h2 class="font-bold font-merriweathersans text-md md:text-xl">Transfert d'argent</h2>
          <p class="text-xs md:text-sm text-neutral-20 font-normal">
            Gérez les réseaux en cas de dépannage
          </p>
        </article>

        <main class="space-y-2">
          <SwitchNetworkActionLine
            v-model="
              all_cash_in[index][
                `${availableMoneyTransfertServiceAvailabilities[index].provider!.name}`
              ]
            "
            v-for="(item, index) in availableMoneyTransfertServiceAvailabilities"
            :key="item.id"
            :service-availability="item"
          >
          </SwitchNetworkActionLine>
        </main>
      </section>
      <!-- transfert remittance  -->
      <section
        class="flex-1 bg-white p-4 rounded-lg shadow border border-neutral-70 flex flex-col gap-6"
      >
        <article class="">
          <h2 class="font-bold font-merriweathersans text-md md:text-xl">Collecte remittance</h2>
          <p class="text-xs md:text-sm text-neutral-20 font-normal">Gérez les pays de remittance</p>
        </article>

        <main class="space-y-2">
          <!-- grid  -->
          <SwitchNetworkActionLineRemittance
            v-model="
              all_cash_out[index][
                `${availableMoneyTransfertServiceAvailabilities[index].provider!.name}`
              ]
            "
            v-for="(item, index) in remittanceCountries"
            :key="index"
            :service-availability="item"
            :country_type="item"
          >
          </SwitchNetworkActionLineRemittance>
        </main>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useUpdateProviderServiceAvailibilityMutation } from '@/composables/queries/useProviderQueries'
import { useLoaderStore } from '@/shared/stores/useLoaderStore'
import type {
  ProviderServiceAvailabilityPayload,
  ServiceAvailabilityResponse,
} from '@/services/providers/provider-type'
import { computed, reactive, ref, type PropType, type Reactive } from 'vue'
import { useToast } from 'vue-toastification'
import CommonButton from '../buttons/commonButton.vue'
import SwitchNetworkActionLine from './switchNetworkActionLine.vue'
import { useAuthStore } from '@/features/auth/stores/useAuthStore'
import { ProviderServiceAvailibilityRouteApi } from '@/services/providers/provider-constants'
import { storeToRefs } from 'pinia'
import { useCountryStore } from '@/features/countries/stores/useCountryStore'
import SwitchNetworkActionLineRemittance from './switchNetworkActionLineRemittance.vue'

const { serviceAvailabilities } = defineProps({
  serviceAvailabilities: {
    type: Object as PropType<ServiceAvailabilityResponse[]>,
    required: true,
  },
})

const remittanceCountries = ref([
  {
    id: '1',
    name: 'FRANCE',
    image_url: 'https://flagcdn.com/w320/fr.png',
  },
  {
    id: '2',
    name: 'BELGIQUE',
    image_url: 'https://flagcdn.com/w320/be.png',
  },
])

const availableMoneyTransfertServiceAvailabilities = computed(() => {
  return serviceAvailabilities.filter((el) => {
    return el.provider?.money_transfer_enabled
  })
})

const toast = useToast()
const { currentCountry } = storeToRefs(useCountryStore())
const { hasActionPermission } = useAuthStore()
const { mutateAsync: updateCurrentServiceProvider } = useUpdateProviderServiceAvailibilityMutation()
const { startLoadingSkeleton, stopLoadingSkeleton } = useLoaderStore()

const all_cash_in = reactive(
  availableMoneyTransfertServiceAvailabilities.value.map((el) => {
    return {
      [`${el.provider!.name}`]: el.cashin_enabled,
    }
  }),
)

const all_cash_out = reactive(
  remittanceCountries.value.map((el) => {
    return {
      // [`${el.provider!.name}`]: el.cashout_enabled,
      [`${el.name}`]: true,
    }
  }),
)

const getCurrentValue = (
  data: Reactive<
    {
      [x: string]: boolean
    }[]
  >,
  serviceName: string,
): boolean => {
  let current_value = false

  for (let index = 0; index < data.length; index++) {
    const item = data[index]
    for (const key in item) {
      if (Object.prototype.hasOwnProperty.call(item, key)) {
        const value = item[key]
        if (serviceName.toLowerCase() === key.toLowerCase()) {
          current_value = value
          return current_value
        }
      }
    }
  }
  return current_value
}

const updateCurrentServiceProviderHandler = async () => {
  const payloads: ProviderServiceAvailabilityPayload[] = []

  for (let index = 0; index < serviceAvailabilities.length; index++) {
    const currentService = serviceAvailabilities[index]
    const currentServiceName = serviceAvailabilities[index].provider!.name
    let current_cash_in_enabled = getCurrentValue(all_cash_in, currentServiceName)

    const payload: ProviderServiceAvailabilityPayload = {
      cashin_issuer_id: currentService.cashin_issuer!.id,
      cashout_issuer_id: currentService.cashout_issuer!.id,
      id: currentService.id,
      cashin_enabled: current_cash_in_enabled,
      // Pour remittance, on garde les valeurs existantes pour cashout et airtime
      cashout_enabled: currentService.cashout_enabled,
      airtime_enabled: currentService.airtime_enabled,
      airtime_issuer_id: currentService.airtime_issuer_id,
      provider_id: currentService.provider_id ?? currentService.provider!.id,
      must_pay_fees: currentService.must_pay_fees,
    }

    payloads.push(payload)
  }

  await updateCurrentServiceProvider(payloads)

  toast.success('Le flux a bien été actualisé')
}
</script>

<style scoped></style>
