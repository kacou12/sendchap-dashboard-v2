<template>
  <Dialog :key="transactionSnapshot?.id" v-model:open="open">
    <DropdownMenu>
      <DropdownMenuTrigger as-child>
        <Button variant="ghost" class="w-8 h-8 p-0 text-neutral-30">
          <span class="sr-only">Open menu</span>
          <MoreHorizontal class="w-4 h-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" class="text-xs text-neutral-10 font-worksans">
        <!-- OPEN USER ACCOUNT MODAL -->
        <DialogTrigger as-child>
          <DropdownMenuItem @click="contentModalAction = 'SHOW'">
            Voir les details
          </DropdownMenuItem>
        </DialogTrigger>

        <DialogTrigger as-child>
          <DropdownMenuItem @click="contentModalAction = 'VALIDE'">Valider</DropdownMenuItem>
        </DialogTrigger>

        <DialogTrigger as-child>
          <DropdownMenuItem @click="contentModalAction = 'REJECT'">Rejeter</DropdownMenuItem>
        </DialogTrigger>

        <DialogTrigger as-child>
          <DropdownMenuItem @click="contentModalAction = 'RESTART'">
            Relancer la transaction
          </DropdownMenuItem>
        </DialogTrigger>
      </DropdownMenuContent>
    </DropdownMenu>

    <!-- USER ACCOUNT MODAL -->
    <DialogContent
      :show-close-button="false"
      :class="isSuperAdmin ? 'sm:max-w-[600px]' : 'sm:max-w-[480px]'"
      class="max-w-[90%] rounded-lg font-worksans"
    >
      <article v-if="contentModalAction == 'SHOW'" class="w-full">
        <DialogHeader
          class="flex flex-row justify-between bg-[url('/src/assets/images/hexagone.png')] items-center border-b-[1px] border-neutral-200"
        >
          <DialogTitle>Resumé de la transaction</DialogTitle>
          <!-- <DialogDescription>
                        Make changes to your profile here. Click save when you're done.
                    </DialogDescription> -->

          <!-- CLOSE ICON SVG -->
          <DialogClose
            class="w-fit rounded-sm opacity-70 transition-opacity hover:opacity-100 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
          >
            <!-- <X class="w-4 h-4" />
                        <span class="sr-only">Close</span> -->
            <close-icon></close-icon>
          </DialogClose>
        </DialogHeader>
        <div
          class="text-sm px-6 space-y-5 pb-5 border-b-[1px] border-neutral-200"
          v-if="transactionSnapshot"
        >
          <section>
            <CommonNavigationTab :tabs="detailsTransactionTabs">
              <template #details>
                <TransactionUemoaDetailsInfo :transaction="transactionSnapshot">
                </TransactionUemoaDetailsInfo>
              </template>
              <template #logs>
                <TransactionUemoaLogsDetails
                  :logs="transactionSnapshot.logs"
                ></TransactionUemoaLogsDetails>
              </template>
              <template #attempts>
                <TransactionAttemptsUemoaDetails
                  :transaction="transactionSnapshot"
                  :attempts="transactionSnapshot.attempts ?? []"
                  :on-validate-attempt="validateAttempt"
                  :on-reject-attempt="rejectAttempt"
                ></TransactionAttemptsUemoaDetails>
              </template>
            </CommonNavigationTab>
          </section>
          <!-- <section v-else>
            <TransactionDetailsInfo :transaction="transactionSnapshot"> </TransactionDetailsInfo>
          </section> -->
        </div>
      </article>

      <RestartTransactionUemoaContent
        v-else-if="contentModalAction == 'RESTART'"
        :transaction="transactionSnapshot!"
        @cancel="open = false"
        @confirm="restartTransactionHandler"
      />

      <article
        v-else-if="contentModalAction == 'VALIDE' || contentModalAction == 'REJECT'"
        class="w-full"
      >
        <DialogHeader class="flex flex-row justify-between items-center">
          <DialogTitle>
            {{ contentModalAction == 'VALIDE' ? 'Valider la tentative' : 'Rejeter la tentative' }}
          </DialogTitle>
          <DialogClose
            class="w-fit rounded-sm opacity-70 transition-opacity hover:opacity-100 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
          >
            <close-icon></close-icon>
          </DialogClose>
        </DialogHeader>

        <div class="px-6 py-6 space-y-4">
          <p class="text-sm text-neutral-30 text-center">
            {{
              contentModalAction == 'VALIDE'
                ? 'Êtes-vous sûr de vouloir valider cette tentative ?'
                : 'Êtes-vous sûr de vouloir rejeter cette tentative ?'
            }}
          </p>
          <div v-if="transactionSnapshot" class="rounded-lg border border-neutral-200 p-4 text-sm">
            <div class="flex items-center justify-between">
              <span class="text-neutral-30">Montant</span>
              <span class="font-semibold text-neutral-10">
                {{ formatPrice(transactionSnapshot.amount, transactionSnapshot.currency) }}
              </span>
            </div>
          </div>
        </div>

        <DialogFooter class="flex gap-2 px-6 pb-6">
          <Button
            class="flex-1 md:py-[22px] text-sm rounded-lg font-medium"
            variant="outline"
            @click="open = false"
          >
            Annuler
          </Button>
          <Button
            class="flex-1 md:py-[22px] text-sm rounded-lg font-normal"
            variant="default"
            @click="contentModalAction == 'VALIDE' ? validateAttempt() : rejectAttempt()"
          >
            Confirmer
          </Button>
        </DialogFooter>
      </article>
    </DialogContent>
  </Dialog>
</template>
<script setup lang="ts">
import closeIcon from '@/shared/components/svg/closeIcon.vue'
import { Button } from '@/shared/components/ui/button'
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

import { useAuthStore } from '@/features/auth/stores/useAuthStore'
import CommonNavigationTab from '@/shared/components/common/CommonNavigationTab.vue'
import { formatPrice } from '@/shared/helpers/common.helpers'
import { useLoaderStore } from '@/shared/stores/useLoaderStore'
import { storeToRefs } from 'pinia'
import { computed, ref, watch } from 'vue'
import { useToast } from 'vue-toastification'
import type {
  RelaunchTransactionPayload,
  TransactionResponse,
} from '../../services/transaction-type'
import RestartTransactionUemoaContent from './uemoa/RestartTransactionUemoaContent.vue'
import TransactionUemoaDetailsInfo from './uemoa/transactionUemoaDetailsInfo.vue'
import TransactionUemoaLogsDetails from './uemoa/transactionUemoaLogsDetails.vue'
import TransactionAttemptsUemoaDetails from './uemoa/transactionAttemptsUemoaDetails.vue'

const { isSuperAdmin } = storeToRefs(useAuthStore())

const detailsTransactionTabs = [
  {
    id: 'details',
    name: 'Details',
  },
  {
    id: 'logs',
    name: 'Logs',
  },
  {
    id: 'attempts',
    name: 'Attempts',
  },
]

const { transaction } = defineProps<{
  transaction: TransactionResponse
}>()

const { hasActionPermission } = useAuthStore()
const {
  startLoading,
  stopLoading,
  startLoadingSkeleton,
  stopLoadingSkeleton,
  startIsLoadingTransaction,
  stopIsLoadingTransaction,
} = useLoaderStore()
const transactionSnapshot = ref<TransactionResponse>()

// const { mutateAsync: updateTransactionStatus } = useUpdateTransactionStatusMutation()
// const { mutateAsync: relaunchTransaction } = useRelaunchTransactionMutation()

const open = ref(false)

const toast = useToast()

const contentModalAction = ref<'SHOW' | 'RESTART' | 'VALIDE' | 'REJECT'>()

function copy(id: string) {
  navigator.clipboard.writeText(id)
}

const validateAttempt = async () => {
  startLoading()
  //   try {
  //     await updateTransactionStatus({
  //       transaction_id: transactionSnapshot.value?.id,
  //       status: TransactionStatusEnum.SUCCESS.value,
  //     })

  //     toast.success('La tentative a bien été validée')
  //   } catch (err) {
  //   } finally {
  //     open.value = false
  //   }
}

const rejectAttempt = async () => {
  //   startLoading()
  //   try {
  //     await updateTransactionStatus({
  //       transaction_id: transactionSnapshot.value?.id,
  //       status: TransactionStatusEnum.FAILED.value,
  //     })
  //     toast.success('La tentative a bien été rejetée')
  //   } catch (err) {
  //   } finally {
  //     open.value = false
  //   }
}

const restartTransactionHandler = async (
  payload: Omit<RelaunchTransactionPayload, 'transactionId'>,
) => {
  //   startLoadingSkeleton()
  //   const dataPayload = {
  //     ...payload,
  //     issuerName: payload.issuerName?.toLowerCase(),
  //     phoneNumber:
  //       payload.issuerName != null
  //         ? removeDialCodeByISO(payload.phoneNumber!, payload.country_iso_code!)
  //         : undefined,
  //   }
  //   await relaunchTransaction([
  //     {
  //       id: transactionSnapshot.value?.id!,
  //       data: dataPayload,
  //     },
  //   ])
  //   open.value = false
  //   stopLoadingSkeleton()
}
const pendingPayoutAttempt = computed(() => {
  //   const test = transactionSnapshot.value
  //   return (
  //     transactionSnapshot.value?.attempts?.find(
  //       (attempt) =>
  //         attempt.operation === 'payout' &&
  //         transactionSnapshot.value?.status.toLowerCase().includes('succ') &&
  //         (attempt.status === 'Pending' ||
  //           attempt.status === 'Processing' ||
  //           attempt.status === 'Failed'),
  //     ) ?? null
  //   )
})

watch(
  open,
  (isOpen) => {
    // if (isOpen) {
    //   transactionSnapshot.value = { ...transaction }
    // } else if (!isOpen) {
    //   transactionSnapshot.value = undefined
    // }
    transactionSnapshot.value = { ...transaction }
  },
  { immediate: true },
)
</script>
