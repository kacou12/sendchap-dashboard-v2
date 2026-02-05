<template>
  <div class="">
    <Dialog v-model:open="open">
      <DropdownMenu>
        <DropdownMenuTrigger as-child>
          <Button variant="ghost" class="w-8 h-8 p-0 text-neutral-30">
            <span class="sr-only">Open menu</span>
            <MoreHorizontal class="w-4 h-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" class="text-xs text-neutral-10 font-worksans">
          <!-- OPEN USER ACCOUNT MODAL -->
          <!-- <DialogTrigger as-child>

                        <DropdownMenuItem @click="contentModalAction = 'SHOW_PROVIDERS'">
                            Voir les providers
                        </DropdownMenuItem>
                    </DialogTrigger> -->

          <DialogTrigger as-child>
            <DropdownMenuItem @click="contentModalAction = 'UPDATE_PROVIDERS'"
              >Modifier les providers
            </DropdownMenuItem>
          </DialogTrigger>
          <!-- <DialogTrigger as-child>
                        <DropdownMenuItem @click="contentModalAction = 'DELETE'">Supprimer</DropdownMenuItem>
                    </DialogTrigger> -->
        </DropdownMenuContent>
      </DropdownMenu>

      <!-- USER ACCOUNT MODAL -->
      <DialogContent class="max-w-[90%] rounded-lg sm:max-w-[480px] font-worksans">
        <article v-if="contentModalAction == 'UPDATE_PROVIDERS'">
          <DialogHeader class="flex flex-row justify-between items-center">
            <DialogTitle>Modification des taux</DialogTitle>
            <!-- CLOSE ICON SVG -->
            <DialogClose
              class="w-fit rounded-sm opacity-70 transition-opacity hover:opacity-100 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
            >
              <!-- <X class="w-4 h-4" />
                            <span class="sr-only">Close</span> -->
              <close-icon></close-icon>
            </DialogClose>
          </DialogHeader>
          <div class="text-sm px-6 my-8 space-y-4">
            <!-- content -->
            <div class="space-y-5">
              <div class="space-y-2">
                <p class="text-sm text-neutral-20">Nom de l'agreggateur</p>
                <Input
                  disabled
                  :default-value="issuerProviderRate.issuer_name"
                  type="text"
                  id="issuer_name"
                />
              </div>
              <div class="space-y-2">
                <p class="text-sm text-neutral-20">Pays</p>

                <CustomCountrySelect
                  v-if="isFetchedIssuer"
                  v-model="current_country_id"
                  border-color="border-neutral-60"
                  default-width="w-full"
                  class="w-full"
                  title="Choix de l'agreggateur"
                  :elements="
                    issuerProviderRate.countries!.map((country) => ({
                      name: country.name,
                      value: country.id,
                      country_image_url: country.image_url,
                    }))
                  "
                >
                </CustomCountrySelect>
              </div>

              <div class="space-y-2">
                <p class="text-sm text-neutral-20">Choix du provider</p>

                <CustomProviderRateSelect
                  v-if="isFetchedProvider"
                  v-model="current_provider_id"
                  border-color="border-neutral-60"
                  default-width="w-full"
                  class="w-full"
                  title="Choix du provider"
                  :elements="
                    currentCountryProviders.providers.map((provider) => ({
                      name: `${provider.name} (${provider.name})`,
                      value: provider.id,
                      country_image_url: currentCountryProviders.image_url,
                    }))
                  "
                >
                </CustomProviderRateSelect>
              </div>
            </div>

            <section class="space-y-2">
              <p class="text-sm text-neutral-20">taux de collecte (cash out)</p>
              <div class="flex gap-3 w-full relative">
                <Input
                  class="pl-14"
                  id="cashin_rate"
                  v-model="cashout_rate_model"
                  placeholder="cash out rate"
                  required
                />
                <span
                  class="absolute start-0 inset-y-0 flex items-center justify-center px-2 border-r text-neutral-30"
                >
                  %
                </span>
              </div>
            </section>

            <section class="space-y-2">
              <p class="text-sm text-neutral-20">taux de transfert (cash in)</p>
              <div class="flex gap-3 w-full relative">
                <Input
                  class="pl-14"
                  id="cashin_rate"
                  v-model="cashin_rate_model"
                  placeholder="cash in rate"
                  required
                />
                <span
                  class="absolute start-0 inset-y-0 flex items-center justify-center px-2 border-r text-neutral-30"
                >
                  %
                </span>
              </div>
            </section>
          </div>
          <DialogFooter class="flex gap-2 px-6 pb-6">
            <!-- <Button class="flex-1 py-[22px]  text-sm rounded-lg" variant="outline">
                            Rejeter la verification
                        </Button> -->
            <Button
              class="flex-1 md:py-[22px] text-sm rounded-lg font-medium"
              variant="outline"
              @click="open = false"
            >
              Annuler
            </Button>
            <Button
              @click="updateIssuerHandler"
              class="flex-1 md:py-[22px] text-sm rounded-lg bg-primary font-normal"
              variant="default"
            >
              Confirmer
            </Button>
          </DialogFooter>
          <!-- <common-modal></common-modal> -->
        </article>
      </DialogContent>
    </Dialog>
  </div>
</template>
<script setup lang="ts">
import closeIcon from '@/shared/components/svg/closeIcon.vue'
import { Button } from '@/shared/components/ui/button'
import CommonSelect from '@/shared/components/common/commonSelect.vue'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/components/ui/dropdown-menu'
import { MoreHorizontal } from 'lucide-vue-next'

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/shared/components/ui/dialog'
import DialogClose from '@/shared/components/ui/dialog/DialogClose.vue'

import Input from '@/shared/components/ui/input/Input.vue'
import { useUpdateIssuerProviderRateMutation } from '@/composables/queries/useIssuerProviderRateQueries'
import type {
  GroupedIssuerRates,
  IssuerProviderRateResponse,
  IssuerProviderRateUpdatePayload,
} from '@/services/issuer-provider-rate/Issuer-provider-rate-type'
import { computed, onMounted, ref, watch } from 'vue'
import { useToast } from 'vue-toastification'
import { useIssuersFiltersQuery } from '@/composables/queries/useIssuerQueries'
import { useProvidersFiltersQuery } from '@/composables/queries/useProviderQueries'
import CustomProviderRateSelect from '@/shared/components/common/customProviderRateSelect.vue'
import type { CountryResponse } from '@/services/country/country-type'
import CustomCountrySelect from '@/shared/components/common/customCountrySelect.vue'
import type { IssuerProviderRateCountry } from '@/types/issuerProviderRate.types'

const { issuerProviderRate } = defineProps<{
  issuerProviderRate: IssuerProviderRateResponse
}>()

const { mutateAsync: updateIssuersProviderRate } = useUpdateIssuerProviderRateMutation()
const { data: issuersData, isFetched: isFetchedIssuer } = useIssuersFiltersQuery()
const { data: providersData, isFetched: isFetchedProvider } = useProvidersFiltersQuery()

const toast = useToast()

const current_country_id = ref(issuerProviderRate.countries[0].id)
const current_provider_id = ref(issuerProviderRate.countries[0].providers[0].id)

const currentCountryProviders = ref<IssuerProviderRateCountry>(issuerProviderRate.countries[0])

const issuersProviderRateActionState = ref({
  cashin_rate: issuerProviderRate.countries[0].providers[0].cashin_rate,
  cashout_rate: issuerProviderRate.countries[0].providers[0].cashout_rate,
  issuer_provider_rate_id: issuerProviderRate.countries[0].providers[0].issuer_provider_rate_id,
  current_provider: issuerProviderRate.countries[0].providers[0],
})

const cashin_rate_model = defineModel('cashin_rate_model', {
  set(value: string) {
    issuersProviderRateActionState.value.cashin_rate = parseFloat(value)

    return value
  },
  get(v) {
    if (v === undefined) {
      const default_cashin_rate = issuersProviderRateActionState.value.cashin_rate
      return default_cashin_rate
    }
    return v
  },
  default: undefined,
})

const cashout_rate_model = defineModel('cashout_rate_model', {
  set(value: string) {
    issuersProviderRateActionState.value.cashout_rate = parseFloat(value)

    return value
  },
  get(v) {
    if (v === undefined) {
      const default_cashout_rate = issuersProviderRateActionState.value.cashout_rate
      return default_cashout_rate
    }
    return v
  },
  default: undefined,
})

watch(
  () => currentCountryProviders.value.id,
  (n, o) => {
    const findedFirstProvider = issuerProviderRate.countries.find((countryProviders) => {
      return countryProviders.id == n
    })
    issuersProviderRateActionState.value.current_provider = findedFirstProvider!.providers[0]
  },
)

watch(
  () => issuersProviderRateActionState.value.current_provider,
  (n, o) => {
    const currentProvider = n

    issuersProviderRateActionState.value.cashin_rate = currentProvider!.cashin_rate
    issuersProviderRateActionState.value.cashout_rate = currentProvider!.cashout_rate
    issuersProviderRateActionState.value.current_provider = currentProvider
    issuersProviderRateActionState.value.issuer_provider_rate_id =
      currentProvider!.issuer_provider_rate_id
  },
  {
    deep: true,
  },
)

watch(current_provider_id, (n, o) => {
  const currentProvider = currentCountryProviders.value.providers.find(
    (provider) => provider.id == n,
  )
  issuersProviderRateActionState.value.current_provider = currentProvider!
})

watch(current_country_id, (n, o) => {
  currentCountryProviders.value = issuerProviderRate.countries.find((country) => {
    return country.id == n
  })!
})

const updateIssuerHandler = async () => {
  // const payload = { ...issuersProviderRateActionState.value };
  const payload: IssuerProviderRateUpdatePayload = {
    cashin_rate: issuersProviderRateActionState.value.cashin_rate,
    cashout_rate: issuersProviderRateActionState.value.cashout_rate,
    id: issuersProviderRateActionState.value.current_provider.issuer_provider_rate_id,
  }
  await updateIssuersProviderRate(payload)
  open.value = false
  toast.success('Les taux ont bien été modifiés')
}

const open = ref(false)
const contentModalAction = ref<'SHOW_PROVIDERS' | 'UPDATE_PROVIDERS' | 'DELETE'>()

function copy(id: string) {
  navigator.clipboard.writeText(id)
}
</script>
