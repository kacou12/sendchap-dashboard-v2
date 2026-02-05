<template>
  <Dialog v-model:open="open" id="verificationModal">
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

        <DialogTrigger
          as-child
          v-if="
            hasActionPermission({
              v1_object: UserVerificationRouteApi.updateStatusName,
              v2_action: 'PUT',
            })
          "
        >
          <DropdownMenuItem
            v-if="userVerification.status == UserVerificationStatusEnum.IN_PROGRESS"
            @click="contentModalAction = 'VALIDE'"
            >Valider</DropdownMenuItem
          >
        </DialogTrigger>

        <DialogTrigger
          as-child
          v-if="
            hasActionPermission({
              v1_object: UserVerificationRouteApi.updateStatusName,
              v2_action: 'PUT',
            })
          "
        >
          <DropdownMenuItem
            v-if="userVerification.status == UserVerificationStatusEnum.IN_PROGRESS"
            @click="contentModalAction = 'REJECT'"
            >Rejeter</DropdownMenuItem
          >
        </DialogTrigger>
      </DropdownMenuContent>
    </DropdownMenu>

    <!-- USER ACCOUNT MODAL -->
    <DialogContent class="max-w-[90%] rounded-lg sm:max-w-[480px] font-worksans">
      <article v-if="contentModalAction == 'SHOW'" class="flex flex-col">
        <DialogHeader
          class="flex flex-row justify-between items-center border-b-[1px] border-neutral-200"
        >
          <DialogTitle>detail utilisateur</DialogTitle>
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
          class="text-sm px-6 space-y-5 pb-5 border-b-[1px] border-neutral-200 h-[calc(100vh-150px)] overflow-y-auto"
        >
          <section class="user-informations space-y-3">
            <h2 class="text-[16px] font-semibold text-neutral-10">Informations utilisateur</h2>
            <div class="flex">
              <p class="flex-1 text-neutral-20">Nom</p>
              <p class="flex-1 text-neutral-10 font-medium">
                {{ userVerification.user?.firstname }}
              </p>
            </div>
            <div class="flex">
              <p class="flex-1 text-neutral-20">Prénom</p>
              <p class="flex-1 text-neutral-10 font-medium">
                {{ userVerification.user?.lastname }}
              </p>
            </div>
            <div class="flex">
              <p class="flex-1 text-neutral-20">Numéro de télephone</p>
              <p class="flex-1 text-neutral-10 font-medium">{{ userVerification.user?.phone }}</p>
            </div>
            <div class="flex">
              <p class="flex-1 text-neutral-20">Date d'inscription</p>
              <p class="flex-1 text-neutral-10 font-medium">
                {{ formatDate(userVerification.created_at) }}
              </p>
            </div>
            <div class="flex">
              <p class="flex-1 text-neutral-20">Date de naissance</p>
              <p class="flex-1 text-neutral-10 font-medium">
                {{ formatDate(userVerification.user!.birthdate!) }}
              </p>
            </div>
            <div class="flex">
              <p class="flex-1 text-neutral-20">ID utiliateur</p>
              <p class="flex-1 text-neutral-10 font-medium">{{ userVerification.user?.id }}</p>
            </div>
            <div class="flex">
              <!-- <CommonButton title="Modifier le profil"></CommonButton> -->
              <UpdateUserManagementModal :user-verfication="userVerification">
              </UpdateUserManagementModal>
            </div>
          </section>
          <section class="document-informations space-y-5">
            <h2 class="text-[16px] font-semibold text-neutral-10">Document soumis</h2>
            <div class="flex">
              <p class="flex-1 text-neutral-20">Type de document</p>
              <p class="flex-1 text-neutral-10 font-medium">
                {{ formatDocumentType(userVerification.document_type!) }}
              </p>
            </div>

            <!-- <div class="flex " v-if="userVerification.user?.avatar">
                            <div class="flex-1">Recto</div>
                            <div class="flex-1">
                                <div class="w-20 h-20  rounded-full bg-cover bg-center"
                                    :style="{ backgroundImage: `url(${userVerification.user?.avatar})` }"></div>
                            </div>
                        </div> -->
            <div class="flex">
              <div class="flex-1">Document</div>
              <div class="flex-1 space-y-1">
                <documentType
                  v-for="(file, index) in userVerification.files_urls"
                  :key="index"
                  :document="file"
                />
              </div>
            </div>

            <section class="historique space-y-3">
              <div class="flex">
                <p class="flex-1 text-neutral-20">Date de soumission</p>
                <p class="flex-1 text-neutral-10 font-medium">
                  {{ formatDate(userVerification.created_at) }} à
                  {{ formatTime(userVerification.created_at) }}
                </p>
              </div>
            </section>
          </section>

          <!-- <section class="historique space-y-3 ">
                        <h2 class="text-[16px] font-semibold text-neutral-10">Historique des actions</h2>
                        <div class="flex ">
                            <p class="flex-1 text-neutral-20">Date de soumission</p>
                            <p class="flex-1 text-neutral-10 font-medium">{{ formatDate(userVerification.created_at) }}
                            </p>
                        </div>
                        <div class="flex ">
                            <p class="flex-1 text-neutral-20">Heure de soumission</p>
                            <p class="flex-1 text-neutral-10 font-medium">{{ formatTime(userVerification.created_at) }}
                            </p>
                        </div>
                    </section> -->
        </div>
        <DialogFooter
          class="flex gap-2 px-6 pb-6"
          v-if="
            userVerification.status == UserVerificationStatusEnum.IN_PROGRESS &&
            hasActionPermission({
              v1_object: UserVerificationRouteApi.updateStatusName,
              v2_action: 'PUT',
            })
          "
        >
          <!-- <Button class="flex-1 py-[22px]  text-sm rounded-lg" variant="outline">
                        Rejeter la verification
                    </Button> -->
          <div class="flex-1">
            <rejectReasonModal :user-verification="userVerification"> </rejectReasonModal>
          </div>
          <Button
            class="flex-1 py-[22px] text-sm rounded-lg"
            variant="default"
            @click="validateUserVerificationHandler"
          >
            Valider la verification
          </Button>
        </DialogFooter>
      </article>

      <article v-else-if="contentModalAction == 'VALIDE'" class="flex flex-col">
        <DialogHeader class="flex flex-row justify-between items-center">
          <DialogTitle>Valider la demande</DialogTitle>

          <!-- CLOSE ICON SVG -->
          <DialogClose
            class="w-fit rounded-sm opacity-70 transition-opacity hover:opacity-100 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
          >
            <!-- <X class="w-4 h-4" />
                            <span class="sr-only">Close</span> -->
            <close-icon></close-icon>
          </DialogClose>
        </DialogHeader>
        <section class="my-8">
          <p class="text-sm text-neutral-20 text-center">Voulez-vous valider cette demande ?</p>
        </section>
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
            @click="validateUserVerificationHandler"
            class="flex-1 py-[22px] text-sm rounded-lg bg-primary font-normal"
            variant="default"
          >
            Confirmer
          </Button>
        </DialogFooter>
      </article>

      <article v-else-if="contentModalAction == 'REJECT'">
        <form @submit.prevent="onSubmit">
          <DialogHeader class="flex flex-row justify-between items-center">
            <DialogTitle>Rejeter la demande</DialogTitle>

            <!-- CLOSE ICON SVG -->
            <DialogClose
              class="w-fit rounded-sm opacity-70 transition-opacity hover:opacity-100 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
            >
              <!-- <X class="w-4 h-4" />
                            <span class="sr-only">Close</span> -->
              <close-icon></close-icon>
            </DialogClose>
          </DialogHeader>

          <main class="m-6 text-sm">
            <section class="user-informations space-y-3">
              <p class="font-medium">Êtes-vous sûr(e) de vouloir rejeter cette vérification ?</p>

              <p class="text-neutral-20">
                Nous comprenons que cette décision peut avoir un impact important pour
                l’utilisateur. Assurez-vous que le motif de rejet sélectionné est précis et justifié
                pour éviter toute confusion ou frustration.
              </p>
            </section>

            <RejectReasonSelect name="rejectReason" v-model="rejectReason" class="my-5 w-full">
            </RejectReasonSelect>

            <!-- <div class=" w-full">

                        <Textarea v-model="comment" placeholder="Commentaire pour le motif de rejet" />
                    </div> -->
          </main>
          <DialogFooter class="flex gap-2 pb-6">
            <div class="flex gap-2 px-6 pb-5 w-full">
              <Button
                class="flex-1 py-[22px] text-sm rounded-lg"
                variant="outline"
                @click="open = false"
              >
                Annuler
              </Button>
              <Button
                type="submit"
                class="flex-1 py-[22px] text-sm rounded-lg"
                variant="destructive"
              >
                Confirmer le rejet
              </Button>
            </div>
          </DialogFooter>
        </form>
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
import documentType from '@/components/users/documentType.vue'
import rejectReasonModal from '@/components/users/modals/rejectReasonModal.vue'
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
import { useUpdateUserVerificationMutation } from '@/composables/queries/useUsersVerificationQueries'
import {
  UserVerificationDocumentTypeEnum,
  UserVerificationStatusEnum,
  type UserVerificationResponse,
} from '@/services/user-verification/user-verification.type'
import { ref, watch } from 'vue'
import { useToast } from 'vue-toastification'
import RejectReasonSelect from '@/components/users/selects/rejectReasonSelect.vue'
import { Textarea } from '@/shared/components/ui/textarea'
import { useAuthStore } from '@/features/auth/stores/useAuthStore'
import { UserVerificationRouteApi } from '@/services/user-verification/user-verification-constants'
import CommonButton from '@/components/buttons/commonButton.vue'
import UpdateUserManagementModal from './updateUserManagementModal.vue'
import { UserRouteApi } from '@/services/users/user-constants'
import { z } from 'zod'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'

// useUpdateTransactionStatusMutation

const { userVerification } = defineProps<{
  userVerification: UserVerificationResponse
}>()

const { hasActionPermission } = useAuthStore()

const { mutateAsync: updateUserVerificationStatus } = useUpdateUserVerificationMutation(
  userVerification.id,
)

const open = ref(false)

const toast = useToast()

const rejectReasonSchema = z.object({
  rejectReason: z
    .string({ required_error: 'Le motif est requis' })
    .min(1, { message: 'Le motif ne peut pas être vide' })
    .trim(),
})

const { handleSubmit, resetForm } = useForm({
  validationSchema: toTypedSchema(rejectReasonSchema),
})

const contentModalAction = ref<'SHOW' | 'VALIDE' | 'REJECT'>()

const rejectReason = ref()
const comment = ref()

function copy(id: string) {
  navigator.clipboard.writeText(id)
}

const validateUserVerificationHandler = async () => {
  const testTran = { ...userVerification }
  try {
    await updateUserVerificationStatus({
      status: UserVerificationStatusEnum.VERIFIED,
      message: comment.value,
      // reason: rejectReason.value,
    })
    toast.success('La demande a bien été validée')
  } catch (err) {
    console.log('====================================')
    console.log(err)
    console.log('====================================')
  } finally {
    open.value = false
  }
}
const rejectUserVerificationHandler = async () => {
  await updateUserVerificationStatus({
    message: comment.value,
    reason: rejectReason.value,
    status: UserVerificationStatusEnum.REFUSED,
  })
  open.value = false
  toast.success('La demande a bien été rejetée')
}
const onSubmit = handleSubmit(async ({ rejectReason }) => {
  await rejectUserVerificationHandler()
  resetForm()
})

// Helper function to format date
const formatDate = (dateString: string): string => {
  if (!dateString) return ''
  return new Date(dateString).toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

// Helper function to format time
const formatTime = (dateString: string): string => {
  if (!dateString) return ''
  return new Date(dateString).toLocaleTimeString('fr-FR', {
    hour: '2-digit',
    minute: '2-digit',
  })
}

// Helper function to format document type
const formatDocumentType = (type: string): string => {
  switch (type) {
    case UserVerificationDocumentTypeEnum.CNI:
      return "Carte d'identité"
    case UserVerificationDocumentTypeEnum.PASSPORT:
      return 'Passeport'
    default:
      return type
  }
}

watch(rejectReason, (n, o) => {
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
