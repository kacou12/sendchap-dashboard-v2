<template>
  <CommonModal backgroud-color="bg-white" v-model:open="open" :showDivider="false">
    <template #trigger>
      <div class="w-fit">
        <CommonButton
          :title="`Relancer (${transactionsIds.length})`"
          type="destructive"
          class="w-full mt-3"
        >
        </CommonButton>
      </div>
    </template>

    <template #title>Confirmation</template>
    <template #content>
      <div class="text-center">
        Voulez vous vraiment relancer ces
        <span class="font-bold">{{ transactionsIds.length }}</span>
        transaction(s) ?
      </div>
    </template>

    <template #footer>
      <div class="flex gap-2 px-6 py-5 w-full">
        <Button
          class="flex-1 py-[22px] text-sm rounded-lg font-medium"
          variant="outline"
          @click="open = false"
        >
          Annuler
        </Button>
        <Button
          @click.once="valideHandler"
          class="flex-1 py-[22px] text-sm rounded-lg bg-primary font-normal"
          variant="default"
        >
          Confirmer
        </Button>
      </div>
    </template>
  </CommonModal>
</template>

<script setup lang="ts">
import CommonButton from '@/components/buttons/commonButton.vue'
import CommonModal from '@/shared/components/common/commonModal.vue'

import { Button } from '@/shared/components/ui/button'
import { useRelaunchTransactionMutation } from '@/composables/queries/useTransactionQueries'
import { useLoaderStore } from '@/shared/stores/useLoaderStore'
import { ref, watch, type PropType } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from 'vue-toastification'
import { set } from 'zod'

const { startLoading, stopLoading, startIsLoadingTransaction, stopIsLoadingTransaction } =
  useLoaderStore()
const toast = useToast()
const router = useRouter()

const { transactionsIds } = defineProps({
  // confirmHandler: {
  //     type: Function,
  //     required: false
  // },
  transactionsIds: {
    type: Array as PropType<string[]>,
    required: true,
  },
  confirmText: {
    type: String,
    required: false,
    default: '',
  },
})

const { mutateAsync: relaunchTransaction } = useRelaunchTransactionMutation()

const open = ref(false)

const valideHandler = async () => {
  startIsLoadingTransaction()
  // startLoading();

  open.value = false
  await relaunchTransaction(transactionsIds)
  // toast.success("Les transactions ont bien été relancées");
  stopIsLoadingTransaction()
}

// watch(open, (n, v) => {

//     if (!n) {
//         setTimeout(() => {
//             toast.success("Les transactions ont bien été relancées");
//         }, 5000);
//     }
// })
</script>

<style scoped></style>
