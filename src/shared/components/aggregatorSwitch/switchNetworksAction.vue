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
      <!-- Collectes -->
      <section
        class="flex-1 bg-white p-4 rounded-lg shadow border border-neutral-70 flex flex-col gap-6"
      >
        <article class="">
          <h2 class="font-bold font-merriweathersans text-md md:text-xl">Collectes (cash out)</h2>
          <p class="text-xs md:text-sm text-neutral-20 font-normal">
            Gérez les réseaux en cas de dépannage
          </p>
        </article>

        <main class="space-y-2">
          <!-- grid  -->
          <SwitchNetworkActionLine
            v-model="
              all_cash_out[index][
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

      <!-- Transfert d'argent -->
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
          <!-- grid  -->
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
      <!-- air time -->
      <section
        v-if="currentCountry?.iso_code === 'BF'"
        class="flex-1 bg-white p-4 rounded-lg shadow border border-neutral-70 flex flex-col gap-6"
      >
        <article>
          <h2 class="font-bold font-merriweathersans text-md md:text-xl">Airtime</h2>
          <p class="text-xs md:text-sm text-neutral-20 font-normal">Gérez les achats de crédit</p>
        </article>

        <main class="space-y-2">
          <!-- grid  -->
          <SwitchNetworkActionLine
            v-model="
              all_airtime[index][`${availableAirtimeServiceAvailabilities[index].provider!.name}`]
            "
            v-for="(item, index) in availableAirtimeServiceAvailabilities"
            :key="item.id"
            :service-availability="item"
          >
          </SwitchNetworkActionLine>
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

const { serviceAvailabilities } = defineProps({
  serviceAvailabilities: {
    type: Object as PropType<ServiceAvailabilityResponse[]>,
    required: true,
  },
})

const availableMoneyTransfertServiceAvailabilities = computed(() => {
  const test = serviceAvailabilities.filter((el) => {
    return el.provider?.money_transfer_enabled
  })
  return serviceAvailabilities.filter((el) => {
    return el.provider?.money_transfer_enabled
  })
})

const availableAirtimeServiceAvailabilities = computed(() => {
  const test = serviceAvailabilities.filter((el) => {
    return el.provider?.airtime_enabled
  })
  return serviceAvailabilities.filter((el) => {
    return el.provider?.airtime_enabled
  })
})

const valuesAirtimeServiceAvailabilities = computed(() => {
  const test = serviceAvailabilities.filter((el) => {
    return el.airtime_enabled
  })
  return serviceAvailabilities.filter((el) => {
    return el.airtime_enabled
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
      // [`${el.provider!.name}`]: el.cashin_enabled,
      [`${el.provider!.name}`]: el.cashin_enabled,
    }
  }),
)
const testReactive = reactive({
  test: false,
})
const all_cash_out = reactive(
  availableMoneyTransfertServiceAvailabilities.value.map((el) => {
    return {
      // [`${el.provider!.name}`]: el.cashout_enabled,
      [`${el.provider!.name}`]: el.cashout_enabled,
    }
  }),
)
const all_airtime = reactive(
  availableAirtimeServiceAvailabilities.value.map((el) => {
    return {
      // [`${el.provider!.name}`]: el.airtime_enabled,
      [`${el.provider!.name}`]:
        valuesAirtimeServiceAvailabilities.value.find((item) => item.provider_id == el.provider_id)
          ?.airtime_enabled ?? false,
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
    // Parcourir chaque entrée de l'objet à l'index actuel
    for (const key in item) {
      // Vérifier si la clé existe dans l'objet
      if (Object.prototype.hasOwnProperty.call(item, key)) {
        // Maintenant vous pouvez accéder à la valeur booléenne en toute sécurité
        const value = item[key]
        console.log(`Index ${index}, Key ${key}: ${value}`)
        if (serviceName.toLowerCase() === key.toLowerCase()) {
          const cash_type = key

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

  const cash_in = { ...all_cash_in }
  const cash_out = { ...all_cash_out }

  const test = ''

  for (let index = 0; index < serviceAvailabilities.length; index++) {
    const currentService = serviceAvailabilities[index]
    const currentServiceName = serviceAvailabilities[index].provider!.name
    let current_cash_in_enabled = getCurrentValue(all_cash_in, currentServiceName)
    let current_cash_out_enabled = getCurrentValue(all_cash_out, currentServiceName)
    let current_airtime_enabled = getCurrentValue(all_airtime, currentServiceName)

    const payload: ProviderServiceAvailabilityPayload = {
      cashin_issuer_id: currentService.cashin_issuer!.id,
      cashout_issuer_id: currentService.cashout_issuer!.id,
      id: currentService.id,
      cashin_enabled: current_cash_in_enabled,
      cashout_enabled: current_cash_out_enabled,
      airtime_enabled: current_airtime_enabled,
      airtime_issuer_id: currentService.airtime_issuer_id,
      // provider_name: currentService.provider!.name!,
      provider_id: currentService.provider_id ?? currentService.provider!.id,
      must_pay_fees: currentService.must_pay_fees,
    }

    payloads.push(payload)
  }

  // for (let index = 0; index < availableMoneyTransfertServiceAvailabilities.value.length; index++) {
  //     const currentService = availableMoneyTransfertServiceAvailabilities.value[index];
  //     let current_cash_in = getCurrentValue(all_cash_in, availableMoneyTransfertServiceAvailabilities.value[index].provider!.name);
  //     let current_cash_out = getCurrentValue(all_cash_out, availableMoneyTransfertServiceAvailabilities.value[index].provider!.name);
  //     const payload: ProviderServiceAvailabilityPayload = {
  //         cashin_issuer_id: currentService.cashin_issuer!.id,
  //         cashout_issuer_id: currentService.cashout_issuer!.id,
  //         id: currentService.id,
  //         cashin_enabled: current_cash_in,
  //         cashout_enabled: current_cash_out,
  //         airtime_enabled: currentService.airtime_enabled,
  //         airtime_issuer_id: currentService.airtime_issuer_id,
  //         provider_id: currentService.provider_id!,
  //         must_pay_fees: currentService.must_pay_fees

  //     };
  //     payloads.push(payload);
  // }

  // for (let index = 0; index < availableAirtimeServiceAvailabilities.value.length; index++) {
  //     const currentService = availableAirtimeServiceAvailabilities.value[index];
  //     let current_airtime = getCurrentValue(all_airtime, availableAirtimeServiceAvailabilities.value[index].provider!.name);

  //     const payload: ProviderServiceAvailabilityPayload = {
  //         cashin_issuer_id: currentService.cashin_issuer!.id,
  //         cashout_issuer_id: currentService.cashout_issuer!.id,
  //         id: currentService.id,
  //         cashin_enabled: currentService.cashin_enabled,
  //         cashout_enabled: currentService.cashout_enabled,
  //         airtime_enabled: current_airtime,
  //         airtime_issuer_id: currentService.airtime_issuer_id,
  //         provider_id: currentService.provider_id!,
  //         must_pay_fees: currentService.must_pay_fees

  //     };
  //     payloads.push(payload);
  // }

  /////////////////////
  //   "service_availabilities": [
  //     {
  //       "airtime_enabled": false,
  //       "cashin_enabled": true,
  //       "cashin_issuer_id": "180064c1-e92c-4a05-bb42-36825e3dc7be",
  //       "cashout_enabled": true,
  //       "cashout_issuer_id": "180064c1-e92c-4a05-bb42-36825e3dc7be",
  //       "id": "55f4c2c4-c134-463d-b61a-434cb687463f",
  //       "must_pay_fees": true,
  //       "provider_id": "e556abd5-b563-48d4-9540-7f57faae518d"
  //     }
  //   ]
  // }
  // console.log(payloads)

  await updateCurrentServiceProvider(payloads)

  toast.success('le flux a bien été actualisé ')
}
</script>

<style scoped></style>
