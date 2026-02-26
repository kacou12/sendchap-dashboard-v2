<template>
  <div class="flex gap-4 items-center">
    <!-- warning icon  for bloqued -->
    <div v-if="isBlocked" class="p-1">
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M10.0003 19.1666C9.33936 19.1684 8.68979 18.995 8.11771 18.664L3.43263 15.9637C2.8634 15.6321 2.3909 15.1573 2.06213 14.5864C1.73335 14.0155 1.55975 13.3685 1.55859 12.7097V7.29207C1.55975 6.63329 1.73335 5.9863 2.06213 5.41542C2.3909 4.84455 2.8634 4.36969 3.43263 4.03807L8.11771 1.33776C8.69008 1.0073 9.33935 0.833332 10.0003 0.833332C10.6612 0.833332 11.3104 1.0073 11.8828 1.33776L16.5679 4.03807C17.1371 4.36969 17.6096 4.84455 17.9384 5.41542C18.2672 5.9863 18.4408 6.63329 18.4419 7.29207V12.7097C18.4408 13.3685 18.2672 14.0155 17.9384 14.5864C17.6096 15.1573 17.1371 15.6321 16.5679 15.9637L11.8828 18.664C11.3112 18.9961 10.6613 19.1696 10.0003 19.1666ZM10.0003 2.12996C9.5649 2.13016 9.1368 2.24159 8.75658 2.45366L4.03743 5.14545C3.66832 5.36845 3.36353 5.68357 3.15296 6.0599C2.9424 6.43623 2.83329 6.86085 2.83634 7.29207V12.7097C2.83329 13.141 2.9424 13.5656 3.15296 13.9419C3.36353 14.3182 3.66832 14.6334 4.03743 14.8564L8.72251 17.5652C9.10279 17.777 9.53088 17.8882 9.96619 17.8882C10.4015 17.8882 10.8296 17.777 11.2099 17.5652L15.9631 14.8564C16.3385 14.6376 16.6501 14.3243 16.8668 13.9477C17.0835 13.5711 17.1978 13.1443 17.1983 12.7097V7.29207C17.1978 6.85755 17.0835 6.43073 16.8668 6.05411C16.6501 5.67748 16.3385 5.3642 15.9631 5.14545L11.278 2.43662C10.8877 2.21885 10.4472 2.10724 10.0003 2.11293V2.12996ZM10.0001 11.1932C10.2261 11.1932 10.4427 11.1035 10.6025 10.9437C10.7622 10.784 10.852 10.5673 10.852 10.3414V6.37185C10.852 6.14593 10.7622 5.92926 10.6025 5.76951C10.4427 5.60976 10.2261 5.52002 10.0001 5.52002C9.77423 5.52002 9.55756 5.60976 9.39781 5.76951C9.23806 5.92926 9.14831 6.14593 9.14831 6.37185V10.3414C9.14831 10.5673 9.23806 10.784 9.39781 10.9437C9.55756 11.1035 9.77423 11.1932 10.0001 11.1932ZM11.0649 13.4167C11.0649 14.0047 10.5882 14.4815 10.0001 14.4815C9.41203 14.4815 8.9353 14.0047 8.9353 13.4167C8.9353 12.8286 9.41203 12.3519 10.0001 12.3519C10.5882 12.3519 11.0649 12.8286 11.0649 13.4167Z"
          fill="#E57373"
        />
      </svg>
    </div>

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
          <!-- <DropdownMenuItem
            @click="
              $router.push({ name: AppRoute.USERS_MANAGEMENT_USER.name, params: { id: user.id } })
            "
          >
            Voir les details
          </DropdownMenuItem> -->
          <DialogTrigger as-child>
            <DropdownMenuItem @click="contentModalId = 'SHOW'">Voir les details</DropdownMenuItem>
          </DialogTrigger>

          <DialogTrigger
            as-child
            v-if="
              isBlocked &&
              hasActionPermission({
                v1_object: UserRouteApi.getOneName,
                v2_action: 'PUT',
              })
            "
          >
            <DropdownMenuItem @click="contentModalId = 'UNBLOCK'">Débloquer</DropdownMenuItem>
          </DialogTrigger>
          <DialogTrigger
            as-child
            v-else-if="
              !isBlocked &&
              hasActionPermission({
                v1_object: UserRouteApi.getOneName,
                v2_action: 'PUT',
              })
            "
          >
            <DropdownMenuItem @click="contentModalId = 'BLOCK'">Bloquer</DropdownMenuItem>
          </DialogTrigger>
        </DropdownMenuContent>
      </DropdownMenu>

      <!-- USER ACCOUNT MODAL -->
      <DialogContent class="max-w-[90%] rounded-lg sm:max-w-[480px] font-worksans">
        <article v-if="contentModalId == 'SHOW'">
          <UserEuropeInfosModal :user-remittance="user"></UserEuropeInfosModal>
        </article>
        <article v-else-if="contentModalId == 'BLOCK'">
          <DialogHeader class="flex flex-row justify-between items-center">
            <div class="flex items-center gap-2">
              <Ban class="w-4 h-4 text-destructive" />
              <span class="text-destructive">Suspendre l'utilisateur</span>
            </div>
          </DialogHeader>
          <div class="text-sm">
            <!-- content -->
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
                  Attention: Cette action va suspendre immediatement le compte de l'utilisateur. Il
                  ne pourra plus effectuer de transactions jusqu'a la reactivation de son compte.
                </p>
              </section>
            </main>
          </div>
          <DialogFooter class="flex gap-2 pb-6">
            <Button class="flex-1 text-sm rounded-lg" variant="outline" @click="open = false">
              Annuler
            </Button>
            <Button type="submit" class="flex-1 text-sm rounded-lg" variant="destructive">
              <Ban class="w-4 h-4" />Confirmer la suspension
            </Button>
          </DialogFooter>
          <!-- <common-modal></common-modal> -->
        </article>
        <article v-else-if="contentModalId == 'UNBLOCK'">
          <DialogHeader class="flex flex-row justify-between items-center">
            <DialogTitle>debloquage de compte</DialogTitle>

            <!-- CLOSE ICON SVG -->
            <DialogClose
              class="w-fit rounded-sm opacity-70 transition-opacity hover:opacity-100 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
            >
              <!-- <X class="w-4 h-4" />
                            <span class="sr-only">Close</span> -->
              <close-icon></close-icon>
            </DialogClose>
          </DialogHeader>
          <div class="text-sm px-6 my-8 text-center">
            <!-- content -->
            <p>Etes vous sur de vouloir débloquer cet utilisateur ?</p>
          </div>
          <DialogFooter class="flex gap-2 px-6 pb-6">
            <!-- <Button class="flex-1 py-[22px]  text-sm rounded-lg" variant="outline">
                            Rejeter la verification
                        </Button> -->
            <Button
              class="flex-1 py-[22px] text-sm rounded-lg font-medium"
              variant="outline"
              @click="open = false"
            >
              Annuler
            </Button>
            <Button
              @click="unBlockUserHandler"
              class="flex-1 py-[22px] text-sm rounded-lg bg-primary font-normal"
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/components/ui/dropdown-menu'
import { Ban, MoreHorizontal } from 'lucide-vue-next'

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/shared/components/ui/dialog'
import DialogClose from '@/shared/components/ui/dialog/DialogClose.vue'

import { computed, ref } from 'vue'

import { useAuthStore } from '@/features/auth/stores/useAuthStore'
import { useToast } from 'vue-toastification'
import { useUpdateUserMutation } from '../../composables/useUserQueries'
import { UserRouteApi } from '../../services/user-constants'
import type { UserRemittanceResponse } from '../../services/user-type'
import UserEuropeInfosModal from './europe/userEuropeInfosModal.vue'
import SuspensionReasonSelect from '../selects/suspensionReasonSelect.vue'
import Textarea from '@/shared/components/ui/textarea/Textarea.vue'

const { user } = defineProps<{
  user: UserRemittanceResponse
}>()

const { hasActionPermission } = useAuthStore()

const { mutateAsync: updateUser } = useUpdateUserMutation(user.id)
const toast = useToast()

const blockUserHandler = async () => {
  await updateUser({ active: false })
  open.value = false
  toast.success("L'utilisateur a bien été bloqué")
}

const unBlockUserHandler = async () => {
  await updateUser({ active: true })
  open.value = false
  toast.success("L'utilisateur a bien été débloqué")
}

const isBlocked = computed(() => {
  return !user.active
})

const suspensionReason = ref('')
const comment = ref('')

const open = ref(false)
const contentModalId = ref<'BLOCK' | 'UNBLOCK' | 'SHOW'>()

function copy(id: string) {
  navigator.clipboard.writeText(id)
}
</script>
