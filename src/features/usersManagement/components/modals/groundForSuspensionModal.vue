<template>
  <CommonModal
    :show-divider="false"
    :handle-submit="onSubmit"
    backgroud-color="bg-white"
    v-model:open="open"
  >
    <template #trigger>
      <!-- <Button class="py-[22px] text-sm rounded-lg" variant="outline">
        Rejeter la verification
      </Button>
      <slot></slot> -->
      <Button variant="destructive" class="flex items-center gap-2">
        <Ban class="w-4 h-4" />
        Suspendre
        <!-- {{ user?.active ? 'Suspendre' : 'Réactiver' }} -->
      </Button>
    </template>

    <template #title>
      <div class="flex items-center gap-2">
        <Ban class="w-4 h-4 text-destructive" />
        <span class="text-destructive">Suspendre l'utilisateur</span>
      </div>
    </template>
    <template #content>
      <main class="space-y-3 mb-5">
        <section class="flex items-center gap-1 text-sm text-neutral-20">
          <p>Amadou Diallo</p>
          <span>- </span>
          <p>+221 77 123 45 67</p>
        </section>

        <SuspensionReasonSelect
          name="suspensionReason"
          v-model="suspensionReason"
          class="my-5 w-full"
        ></SuspensionReasonSelect>

        <section class="space-y-2">
          <p class="text-sm text-black">Commentaire additionnel</p>
          <Textarea v-model="comment" placeholder="Commentaire pour le motif de rejet" />
        </section>

        <section
          class="user-informations bg-destructive/10 rounded-xl p-3 border-[.5px] border-destructive/20"
        >
          <p class="text-destructive">
            Attention: Cette action va suspendre immediatement le compte de l'utilisateur. Il ne
            pourra plus effectuer de transactions jusqu'a la reactivation de son compte.
          </p>
        </section>
      </main>
    </template>

    <template #footer>
      <div class="flex gap-2 pb-5 w-full">
        <Button class="flex-1 text-sm rounded-lg" variant="outline" @click="open = false">
          Annuler
        </Button>
        <Button type="submit" class="flex-1 text-sm rounded-lg" variant="destructive">
          <Ban class="w-4 h-4" />Confirmer la suspension
        </Button>
      </div>
    </template>
  </CommonModal>
</template>
<script setup lang="ts">
import { toTypedSchema } from '@vee-validate/zod'
import { useForm } from 'vee-validate'
import { ref, watch } from 'vue'
import { useToast } from 'vue-toastification'
import { z } from 'zod'
import SuspensionReasonSelect from '../selects/suspensionReasonSelect.vue'
import Button from '@/shared/components/ui/button/Button.vue'
import CommonModal from '@/shared/components/common/commonModal.vue'
import { Ban } from 'lucide-vue-next'
import Textarea from '@/shared/components/ui/textarea/Textarea.vue'

const rejectReasonSchema = z.object({
  rejectReason: z
    .string({ error: 'Le motif est requis' })
    .min(1, { message: 'Le motif ne peut pas être vide' })
    .trim(),
})

const { handleSubmit, resetForm } = useForm({
  validationSchema: toTypedSchema(rejectReasonSchema),
})

const toast = useToast()

const rejectUserVerificationHandler = async () => {
  //  TODO : Implement suspension reason
  open.value = false
  toast.success('La demande a bien été rejetée')
}

const open = ref(false)

const suspensionReason = ref('')
const comment = ref('')

const onSubmit = handleSubmit(async ({ rejectReason }) => {
  await rejectUserVerificationHandler()
  resetForm()
})

watch(suspensionReason, (n, o) => {
  switch (n) {
    case 'document-illisible':
      comment.value =
        "verification echouée pour document illisible, veuillez réessayer s'il vous plait."
      break
    case 'document-incomplet':
      comment.value =
        "verification echouée pour document incomplet, veuillez réessayer s'il vous plait."
      break
    case 'document-expired':
      comment.value =
        "verification echouée pour document expiré, veuillez réessayer s'il vous plait."
      break
    case 'document-non-conforme':
      comment.value =
        "verification echouée pour non conformité de document, veuillez réessayer s'il vous plait."
      break
    case 'error-informations':
      comment.value =
        "verification echouée pour erreur dans les informations, veuillez réessayer s'il vous plait."
      break
    case 'pays':
      comment.value =
        "verification echouée pour document non valide dans le pays, veuillez réessayer s'il vous plait."
      break
    default:
      comment.value = ''
      break
  }
})
</script>
