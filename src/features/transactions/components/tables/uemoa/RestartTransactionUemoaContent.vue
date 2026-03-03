<template>
  <article>
    <DialogHeader class="flex flex-row justify-between items-center">
      <div>
        <DialogTitle class="flex items-center gap-2">
          <RefreshCw class="w-4 h-4" />
          Relancer la transaction
        </DialogTitle>
        <p class="text-sm text-neutral-30 mt-1">
          {{ transaction.id }} - {{ formatPrice(transaction.amount, transaction.currency) }}
        </p>
      </div>

      <DialogClose
        class="w-fit rounded-sm opacity-70 transition-opacity hover:opacity-100 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
      >
        <close-icon></close-icon>
      </DialogClose>
    </DialogHeader>

    <section class="px-6 py-4 space-y-4 h-[calc(100vh-250px)] overflow-y-auto">
      <p class="text-sm font-medium text-neutral-20">Relancer vers</p>

      <!-- Option: Original number -->
      <div
        class="flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-colors"
        :class="
          relaunchMode === 'original'
            ? 'border-primary bg-white'
            : 'border-neutral-200 hover:border-neutral-300'
        "
        @click="relaunchMode = 'original'"
      >
        <div
          class="w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0"
          :class="relaunchMode === 'original' ? 'border-primary' : 'border-neutral-300'"
        >
          <div v-if="relaunchMode === 'original'" class="w-2.5 h-2.5 rounded-full bg-primary"></div>
        </div>
        <div class="flex-1 min-w-0">
          <p class="text-sm font-medium text-neutral-10">Numero d'origine</p>
          <p class="text-sm text-neutral-30">{{ transaction.beneficiary_phone }}</p>
        </div>
        <span
          v-if="transaction.beneficiary_provider"
          class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-medium text-neutral-10"
        >
          {{ transaction.beneficiary_provider.name }}
        </span>
      </div>

      <!-- Option: Other number -->
      <div
        class="flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-colors"
        :class="
          relaunchMode === 'other'
            ? 'border-primary bg-white'
            : 'border-neutral-200 hover:border-neutral-300'
        "
        @click="relaunchMode = 'other'"
      >
        <div
          class="w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0"
          :class="relaunchMode === 'other' ? 'border-primary' : 'border-neutral-300'"
        >
          <div v-if="relaunchMode === 'other'" class="w-2.5 h-2.5 rounded-full bg-primary"></div>
        </div>
        <div class="flex-1 min-w-0">
          <p class="text-sm font-medium text-neutral-10">Autre numero</p>
          <p class="text-xs text-neutral-30">Specifier un nouveau numero et operateur</p>
        </div>
      </div>

      <!-- Other number form: Country > Provider > Issuer + Phone -->
      <div
        v-if="relaunchMode === 'other'"
        class="space-y-4 rounded-lg border border-neutral-200 p-4"
      >
        <!-- 1. Country select -->
        <div class="space-y-1.5">
          <label class="text-sm font-medium text-neutral-20">Pays</label>
          <Select v-model="selectedCountryId">
            <SelectTrigger class="w-full border-neutral-60">
              <SelectValue placeholder="Choisir un pays" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem v-for="country in countriesList" :key="country.id" :value="country.id">
                  <div class="flex items-center gap-2 py-1">
                    <img
                      :src="`https://flagcdn.com/16x12/${country.iso_code.toLowerCase()}.png`"
                      alt=""
                    />
                    <span class="text-sm font-medium">{{ country.name }}</span>
                  </div>
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <!-- 2. Provider select -->
        <div class="space-y-1.5">
          <label class="text-sm font-medium text-neutral-20">Operateur</label>
          <Select v-model="selectedProviderId" :disabled="!selectedCountryId || isLoadingProviders">
            <SelectTrigger class="w-full border-neutral-60">
              <SelectValue
                :placeholder="isLoadingProviders ? 'Chargement...' : 'Choisir un operateur'"
              />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem
                  v-for="provider in availableProviders"
                  :key="provider.id"
                  :value="provider.id"
                >
                  <div class="flex items-center gap-2 py-1">
                    <span class="text-sm font-medium">{{ provider.name }}</span>
                  </div>
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          <div class="h-5">
            <p
              v-if="!selectedProviderId && selectedCountryId && !isLoadingProviders"
              class="text-xs text-red-500"
            >
              Veuillez choisir un operateur
            </p>
          </div>
        </div>

        <!-- 3. Issuer select -->
        <div class="space-y-1.5">
          <label class="text-sm font-medium text-neutral-20">Issuer</label>
          <Select v-model="selectedIssuerName" :disabled="!selectedProviderId">
            <SelectTrigger class="w-full border-neutral-60">
              <SelectValue placeholder="Choisir un issuer" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem
                  v-for="issuer in availableIssuers"
                  :key="issuer.id"
                  :value="issuer.name"
                >
                  <div class="py-1">
                    <span class="text-sm font-medium">{{ issuer.name }}</span>
                  </div>
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <!-- 4. Phone number -->
        <div class="space-y-1.5">
          <label class="text-sm font-medium text-neutral-20">Numero de telephone</label>
          <CommonInputPhone
            :disable-popover="true"
            :country-code="
              countriesList.find((country) => country.id === selectedCountryId)?.iso_code
            "
            v-model:is-valid="isPhoneValid"
            v-model:national-number="nationalNumber"
            v-model="otherPhone"
          ></CommonInputPhone>
          <div class="h-5">
            <p v-if="phoneError && otherPhone.trim().length > 0" class="text-xs text-red-500">
              {{ phoneError }}
            </p>
          </div>
          <!-- <Input v-model="otherPhone" placeholder="0571234567" type="tel" /> -->
        </div>
      </div>

      <!-- Summary -->
      <div class="rounded-lg border border-neutral-200 p-4 space-y-3">
        <div class="flex items-center justify-between">
          <span class="text-sm text-neutral-30">Montant a relancer</span>
          <span class="text-base font-bold text-neutral-10">
            {{ formatPrice(transaction.amount, transaction.currency) }}
          </span>
        </div>
        <div class="flex items-center justify-between">
          <span class="text-sm text-neutral-30">Vers</span>
          <span class="text-sm font-medium text-neutral-10">
            {{ summaryPhone || 'Non specifie' }}
          </span>
        </div>
        <div class="flex items-center justify-between">
          <span class="text-sm text-neutral-30">Operateur</span>
          <span
            v-if="summaryProviderName"
            class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-medium text-neutral-10"
          >
            {{ summaryProviderName }}
          </span>
          <span v-else class="text-sm text-neutral-30">-</span>
        </div>
        <div class="flex items-center justify-between">
          <span class="text-sm text-neutral-30">Issuer</span>
          <span v-if="summaryIssuerName" class="text-sm font-medium text-neutral-10">
            {{ summaryIssuerName }}
          </span>
          <span v-else class="text-sm text-neutral-30">-</span>
        </div>
      </div>
    </section>

    <DialogFooter class="flex gap-2 px-6 pb-6">
      <Button
        class="flex-1 md:py-[22px] text-sm rounded-lg font-medium"
        variant="outline"
        @click="$emit('cancel')"
      >
        Annuler
      </Button>
      <Button
        :disabled="!isValid"
        @click="handleConfirm"
        class="flex-1 md:py-[22px] text-sm rounded-lg bg-primary font-normal gap-2"
        variant="default"
      >
        <RefreshCw class="w-4 h-4" />
        Confirmer la relance
      </Button>
    </DialogFooter>
  </article>
</template>

<script setup lang="ts">
import closeIcon from '@/shared/components/svg/closeIcon.vue'
import { Button } from '@/shared/components/ui/button'
import { DialogClose, DialogFooter, DialogHeader, DialogTitle } from '@/shared/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/ui/select'
// import { useCountryFiltersQuery } from '@/composables/queries/useCountryQueries'
// import { useProvidersCountryFiltersQuery } from '@/composables/queries/useProviderQueries'
// import type { CountryResponse } from '@/services/country/country-type'
// import type {
//   RelaunchTransactionPayload,
//   TransactionResponse,
// } from '@/services/transactions/transaction-type'
// import { useCountryStore } from '@/stores/useCountryStore'
// import type { ProviderDetailWeb } from '@/types/provider.types'
import { RefreshCw } from 'lucide-vue-next'
import { storeToRefs } from 'pinia'
import { computed, ref, watch } from 'vue'
import CommonInputPhone from '@/shared/components/common/commonInputPhone.vue'
import { formatPrice } from '@/shared/helpers/common.helpers'
import type { CountryResponse } from '@/features/countries/services/countries-type'
import type {
  RelaunchTransactionPayload,
  TransactionResponse,
} from '@/features/transactions/services/transaction-type'
import { useCountryStore } from '@/features/countries/stores/useCountryStore'
import type { ProviderDetailWeb } from '@/shared/types/provider.types'

const props = defineProps<{
  transaction: TransactionResponse
}>()

const isPhoneValid = ref(false)

const emit = defineEmits<{
  cancel: []
  confirm: [payload: Omit<RelaunchTransactionPayload, 'transactionId'>]
}>()

const selectedCountryData = computed(() => {
  return countriesList.value.find((country) => country.id === selectedCountryId.value)
})

// --- Mode ---
const relaunchMode = ref<'original' | 'other'>('original')

// --- Mock Data ---
const MOCK_COUNTRIES: CountryResponse[] = [
  {
    id: '4b1f2a51-50cc-42bb-90df-6d01b0a4450b',
    x_id: 'd092a9iavh5s73d4ff20',
    name: 'Senegal',
    code: '221',
    iso_code: 'SN',
    phonenumber_length: 9,
  },
  {
    id: '52531c90-e957-4ff4-9ff2-776986a10d9b',
    x_id: 'd092g9iavh5s73d4fi2g',
    name: 'Togo',
    code: '228',
    iso_code: 'TG',
    phonenumber_length: 8,
  },
  {
    id: '52909609-168b-4bae-8e0d-41c70a8e0a96',
    x_id: 'd092gi2avh5s73d4fia0',
    name: 'Mali',
    code: '223',
    iso_code: 'ML',
    phonenumber_length: 8,
  },
  {
    id: '85f769bd-1688-4ae8-93c1-bfb964af956b',
    x_id: 'cvcl0fvneclc7ik7mu30',
    name: "Côte d'Ivoire",
    code: '225',
    iso_code: 'CI',
    phonenumber_length: 10,
  },
  {
    id: 'cdb28830-e8c2-49d9-b72c-01621178d773',
    x_id: 'd092ivqavh5s73d4fj90',
    name: 'Burkina Faso',
    code: '226',
    iso_code: 'BF',
    phonenumber_length: 8,
  },
  {
    id: '09f5ebab-3d8f-427d-949a-798e4ba5c750',
    x_id: 'd092mdiavh5s73d4fkmg',
    name: 'Benin',
    code: '229',
    iso_code: 'BJ',
    phonenumber_length: 10,
  },
]

const MOCK_PROVIDERS: ProviderDetailWeb[] = [
  {
    id: 'prov-sn-wave',
    x_id: 'wave-sn',
    name: 'Wave',
    image_url: '',
    country_id: '4b1f2a51-50cc-42bb-90df-6d01b0a4450b',
    country_name: 'Senegal',
    validation_type: 'otp',
    instruction: '',
    extra: ['70', '75', '76', '77', '78'],
    cashout_issuer_used: [],
    cashin_issuer_used: [{ id: 'wave-sn-1', name: 'WAVE_SN' }],
    airtime_enabled: false,
    money_transfer_enabled: true,
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 'prov-sn-orange',
    x_id: 'orange-sn',
    name: 'Orange Money',
    image_url: '',
    country_id: '4b1f2a51-50cc-42bb-90df-6d01b0a4450b',
    country_name: 'Senegal',
    validation_type: 'otp',
    instruction: '',
    extra: ['77', '78'],
    cashout_issuer_used: [],
    cashin_issuer_used: [{ id: 'orange-sn-1', name: 'ORANGE_SN' }],
    airtime_enabled: true,
    money_transfer_enabled: true,
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 'prov-tg-tmoney',
    x_id: 'tmoney-tg',
    name: 'T-Money',
    image_url: '',
    country_id: '52531c90-e957-4ff4-9ff2-776986a10d9b',
    country_name: 'Togo',
    validation_type: 'otp',
    instruction: '',
    extra: ['90', '91', '92'],
    cashout_issuer_used: [],
    cashin_issuer_used: [{ id: 'tmoney-tg-1', name: 'TMONEY_TG' }],
    airtime_enabled: false,
    money_transfer_enabled: true,
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 'prov-ml-orange',
    x_id: 'orange-ml',
    name: 'Orange Money',
    image_url: '',
    country_id: '52909609-168b-4bae-8e0d-41c70a8e0a96',
    country_name: 'Mali',
    validation_type: 'otp',
    instruction: '',
    extra: ['70', '72', '73'],
    cashout_issuer_used: [],
    cashin_issuer_used: [{ id: 'orange-ml-1', name: 'ORANGE_ML' }],
    airtime_enabled: true,
    money_transfer_enabled: true,
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 'prov-ci-mtn',
    x_id: 'mtn-ci',
    name: 'MTN Mobile Money',
    image_url: '',
    country_id: '85f769bd-1688-4ae8-93c1-bfb964af956b',
    country_name: "Côte d'Ivoire",
    validation_type: 'otp',
    instruction: '',
    extra: ['05', '07'],
    cashout_issuer_used: [],
    cashin_issuer_used: [{ id: 'mtn-ci-1', name: 'MTN_CI' }],
    airtime_enabled: false,
    money_transfer_enabled: true,
    created_at: '2024-01-01T00:00:00Z',
  },
]

// --- Country ---
const { currentCountry } = storeToRefs(useCountryStore())

const selectedCountryId = ref<string>(currentCountry.value?.id ?? '')

const countriesList = computed<CountryResponse[]>(() => MOCK_COUNTRIES)

const selectedCountry = computed(
  () => countriesList.value.find((c) => c.id === selectedCountryId.value) ?? null,
)

// --- Provider ---

const selectedProviderId = ref<string>()

const isLoadingProviders = ref(false)
const refetchProviders = () => {}
const availableProviders = computed<ProviderDetailWeb[]>(() =>
  MOCK_PROVIDERS.filter((p) => p.country_id === selectedCountryId.value),
)

const selectedProvider = computed(
  () => availableProviders.value.find((p) => p.id === selectedProviderId.value) ?? null,
)

// --- Issuer ---
const selectedIssuerName = ref<string>()

const availableIssuers = computed(() => selectedProvider.value?.cashin_issuer_used ?? [])

// --- Phone ---
const otherPhone = ref('')
const nationalNumber = ref('')

const phoneError = computed(() => {
  if (!isPhoneValid.value) return 'Numero de telephone invalide'
  const prefixes: string[] = selectedProvider.value?.extra ?? []
  if (
    prefixes.length > 0 &&
    nationalNumber.value &&
    !prefixes.some((p) => nationalNumber.value.startsWith(p))
  ) {
    return `Le numero doit commencer par ${prefixes.join(', ')}`
  }
  return null
})

// --- Summary ---
const summaryPhone = computed(() => {
  if (relaunchMode.value === 'original') return props.transaction.beneficiary_phone
  return otherPhone.value || ''
})

const summaryProviderName = computed(() => {
  if (relaunchMode.value === 'original') return props.transaction.beneficiary_provider?.name ?? null
  return selectedProvider.value?.name ?? null
})

const summaryIssuerName = computed(() => {
  if (relaunchMode.value === 'original') return null
  return selectedIssuerName.value ?? null
})

// --- Validation ---
const isValid = computed(() => {
  if (relaunchMode.value === 'original') return true
  return (
    !!selectedCountryId.value &&
    isPhoneValid.value &&
    !phoneError.value &&
    !!selectedProviderId.value &&
    // !!selectedIssuerName.value &&
    otherPhone.value.trim().length > 0
  )
})

// --- Confirm ---
function handleConfirm() {
  if (!isValid.value) return

  if (relaunchMode.value === 'original') {
    emit('confirm', {})
  } else {
    const test = otherPhone.value.trim()
    const payload: Omit<RelaunchTransactionPayload, 'transactionId'> = {
      phoneNumber: otherPhone.value.trim(),
      issuerName: selectedIssuerName.value,
      provider_id: selectedProviderId.value,
      country_iso_code: selectedCountry.value?.iso_code,
    }
    emit('confirm', payload)
  }
}

// --- Cascading: country changes -> reload providers, reset provider + issuer ---
watch(
  selectedCountryId,
  (countryId) => {
    selectedProviderId.value = undefined
    selectedIssuerName.value = undefined
    if (countryId) {
      selectedCountryId.value = countryId
      refetchProviders()
    }
  },
  { immediate: true },
)

// --- Cascading: provider changes -> reset issuer ---
watch(selectedProviderId, () => {
  selectedIssuerName.value = undefined
})

// --- Reset form when switching back to original ---
watch(relaunchMode, (mode) => {
  if (mode === 'original') {
    otherPhone.value = ''
    selectedProviderId.value = undefined
    selectedIssuerName.value = undefined
    selectedCountryId.value = currentCountry.value?.id ?? ''
  } else {
    if (selectedCountryId.value) {
      refetchProviders()
    }
  }
})
</script>
