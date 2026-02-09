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
          <DialogTrigger as-child>
            <DropdownMenuItem @click="contentModalAction = 'SHOW'">
              Voir les details
            </DropdownMenuItem>
          </DialogTrigger>

          <DialogTrigger as-child>
            <DropdownMenuItem
              @click="
                $router.push({ name: AppRoute.ADMIN_UPDATE_ROLE.name, params: { id: role.id } })
              "
            >
              Modifier</DropdownMenuItem
            >
          </DialogTrigger>
          <DialogTrigger as-child>
            <DropdownMenuItem @click="contentModalAction = 'DELETE'">Supprimer</DropdownMenuItem>
          </DialogTrigger>
        </DropdownMenuContent>
      </DropdownMenu>

      <DialogContent class="max-w-[90%] rounded-lg sm:max-w-[480px] font-worksans">
        <article v-if="contentModalAction == 'DELETE'">
          <DialogHeader class="flex flex-row justify-between items-center">
            <DialogTitle>Supprimer ce rôle</DialogTitle>
            <DialogClose
              class="w-fit rounded-sm opacity-70 transition-opacity hover:opacity-100 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
            >
              <close-icon></close-icon>
            </DialogClose>
          </DialogHeader>
          <div class="text-sm px-6 my-8 text-center">
            <p>Êtes-vous sûr de vouloir supprimer ce rôle ?</p>
          </div>
          <DialogFooter class="flex gap-2 px-6 pb-6">
            <Button
              class="flex-1 py-[22px] text-sm rounded-lg font-medium"
              variant="outline"
              @click="open = false"
            >
              Annuler
            </Button>
            <Button
              @click="deleteRoleHandler"
              class="flex-1 py-[22px] text-sm rounded-lg bg-primary font-normal"
              variant="default"
            >
              Confirmer
            </Button>
          </DialogFooter>
        </article>
        <article v-else-if="contentModalAction == 'SHOW'" class="relative">
          <div
            v-if="isLoading"
            class="absolute top-0 left-0 right-0 bottom-0 bg-white/40 flex items-center justify-center"
          >
            <div role="status">
              <svg
                aria-hidden="true"
                class="w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600"
                viewBox="0 0 100 101"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                  fill="currentColor"
                />
                <path
                  d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                  fill="currentFill"
                />
              </svg>
              <span class="sr-only">Loading...</span>
            </div>
          </div>
          <DialogHeader class="flex flex-row justify-between items-center">
            <DialogTitle>Détails du rôle</DialogTitle>
            <DialogClose
              class="w-fit rounded-sm opacity-70 transition-opacity hover:opacity-100 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
            >
              <close-icon></close-icon>
            </DialogClose>
          </DialogHeader>
          <div class="text-sm px-6 my-8">
            <section class="space-y-2">
              <p class="text-sm text-neutral-20">ID du rôle</p>
              <div class="flex items-center gap-2">
                <Input disabled type="text" value="" v-model="roleState.id" class="flex-1" />
                <Button @click="copy(roleState.id)" variant="outline" class="h-10 w-10 p-0">
                  <span class="sr-only">Copier l'ID</span>
                  <ClipboardCopy class="h-4 w-4" />
                </Button>
              </div>
            </section>

            <section class="space-y-2" @click="showState">
              <p class="text-sm text-neutral-20">Nom du rôle</p>
              <Input disabled type="text" id="name" v-model="roleState.name" class="" />
            </section>

            <section class="space-y-2">
              <p class="text-sm text-neutral-20">Description</p>
              <Textarea disabled v-model="roleState.description" />
            </section>

            <section class="space-y-2">
              <p class="text-sm text-neutral-20">Permissions</p>
              <div v-if="isFetched" class="max-h-[248px] overflow-y-scroll">
                <div v-for="(permission, index) in filterPermissions" :key="index" class="my-3">
                  <div class="flex items-center gap-2">
                    <Input
                      disabled
                      :default-value="
                        getPermissionInfo({
                          v1: permission.v1_object,
                          v2: permission.v2_action,
                        })?.name
                      "
                      placeholder=""
                    />
                    <ConfirmModal
                      confirm-text="Voulez-vous vraiment supprimer cette permission ?"
                      :confirm-handler="() => deleteOnePermissionHandler(permission)"
                    >
                      <button
                        type="button"
                        class="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm p-2.5 text-center inline-flex items-center me-2 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                      >
                        <!-- <svg class="w-5 h-5" aria-hidden="true"
                                                    xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
                                                    <path stroke="currentColor" stroke-linecap="round"
                                                        stroke-linejoin="round" stroke-width="2"
                                                        d="M1 5h12m0 0L9 1m4 4L9 9" />
                                                </svg> -->

                        <svg
                          fill="#ffffff"
                          class="w-5 h-5"
                          version="1.1"
                          id="Layer_1"
                          xmlns="http://www.w3.org/2000/svg"
                          xmlns:xlink="http://www.w3.org/1999/xlink"
                          viewBox="0 0 284.011 284.011"
                          xml:space="preserve"
                        >
                          <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                          <g
                            id="SVGRepo_tracerCarrier"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          ></g>
                          <g id="SVGRepo_iconCarrier">
                            <g>
                              <g>
                                <path
                                  d="M235.732,66.214l-28.006-13.301l1.452-3.057c6.354-13.379,0.639-29.434-12.74-35.789L172.316,2.611 c-6.48-3.079-13.771-3.447-20.532-1.042c-6.76,2.406-12.178,7.301-15.256,13.782l-1.452,3.057L107.07,5.106 c-14.653-6.958-32.239-0.698-39.2,13.955L60.7,34.155c-1.138,2.396-1.277,5.146-0.388,7.644c0.89,2.499,2.735,4.542,5.131,5.68 l74.218,35.25h-98.18c-2.797,0-5.465,1.171-7.358,3.229c-1.894,2.059-2.839,4.815-2.607,7.602l13.143,157.706 c1.53,18.362,17.162,32.745,35.588,32.745h73.54c18.425,0,34.057-14.383,35.587-32.745l11.618-139.408l28.205,13.396 c1.385,0.658,2.845,0.969,4.283,0.969c3.74,0,7.328-2.108,9.04-5.712l7.169-15.093C256.646,90.761,250.386,73.175,235.732,66.214z M154.594,23.931c0.786-1.655,2.17-2.905,3.896-3.521c1.729-0.614,3.59-0.521,5.245,0.267l24.121,11.455 c3.418,1.624,4.878,5.726,3.255,9.144l-1.452,3.057l-36.518-17.344L154.594,23.931z M169.441,249.604 c-0.673,8.077-7.55,14.405-15.655,14.405h-73.54c-8.106,0-14.983-6.328-15.656-14.405L52.35,102.728h129.332L169.441,249.604z M231.62,96.835l-2.878,6.06L83.057,33.701l2.879-6.061c2.229-4.695,7.863-6.698,12.554-4.469l128.661,61.108 C231.845,86.509,233.85,92.142,231.62,96.835z"
                                ></path>
                              </g>
                            </g>
                          </g>
                        </svg>

                        <span class="sr-only">Icon description</span>
                      </button>
                    </ConfirmModal>
                  </div>

                  <!-- <Input disabled v-model="permission.v1" placeholder="" /> -->
                </div>
              </div>
              <div v-else>
                <p class="text-sm text-neutral-20">Aucune permission</p>
              </div>
            </section>
          </div>
        </article>
      </DialogContent>
    </Dialog>
  </div>
</template>

<script setup lang="ts">
import closeIcon from '@/shared/components/svg/closeIcon.vue'
import { Button } from '@/shared/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/shared/components/ui/dialog'
import DialogClose from '@/shared/components/ui/dialog/DialogClose.vue'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/components/ui/dropdown-menu'
import { Textarea } from '@/shared/components/ui/textarea'
import { ClipboardCopy, MoreHorizontal } from 'lucide-vue-next'
// import { useDeleteRoleMutation, useUpdateRoleMutation } from '@/composables/queries/useRoleQueries'
import ConfirmModal from '@/shared/components/modals/confirmModal.vue'
import { useDeleteOnePermissionMutation } from '@/features/roles/composables/useRoleQueries'
import { deleteRoleAdmin } from '@/features/roles/services/roles-service'

import { fetchAdminPoliciesByRoleId } from '@/features/auth/services/auth-service'
import { getPermissionInfo, permissions } from '@/core/constants/permission-constants'
import Input from '@/shared/components/ui/input/Input.vue'
import { computed, ref, toRaw, watch } from 'vue'
import { useToast } from 'vue-toastification'
import type { PermissionDefaultResponse, RoleResponse } from '../services/roles-type'
import { AppRoute } from '@/core/constants/app-route'
// import ManageRolePermissions from '../manageRolePermissions.vue'

const props = defineProps<{
  role: RoleResponse
}>()

const tets = 'a'

// const { mutateAsync: updateRole } = useUpdateRoleMutation(props.role.id)
const { mutateAsync: deleteOnePermission } = useDeleteOnePermissionMutation()

const toast = useToast()
const isFetched = ref(false)

const isLoading = ref(false)

const roleState = ref<{
  id: string
  name: string
  description: string
  permissions: PermissionDefaultResponse[]
}>({
  id: props.role.id,
  name: props.role.name || '',
  description: props.role.description || '',
  permissions: [],
})
const filterPermissions = computed(() => {
  if (!isFetched.value) return []
  return roleState.value.permissions.filter((localPermission) =>
    permissions.value.find(
      (globalPermission) =>
        globalPermission.v1_object == localPermission.v1_object &&
        globalPermission.v2_action == localPermission.v2_action &&
        globalPermission.is_default == null,
    ),
  )
})

// const updatePermissions = (permissions: string[]) => {
//     roleState.value.permissions = permissions;
// }

// const updateRoleHandler = async () => {
//     await updateRoleAdmin(roleState.value);
//     open.value = false;
//     toast.success("Le rôle a bien été modifié");
// }

const deleteRoleHandler = async () => {
  await deleteRoleAdmin(roleState.value.id)
  open.value = false
  toast.success('Le rôle a bien été supprimé')
}
const deleteOnePermissionHandler = async (payload: {
  v1_object: string
  v2_action: string
  subject: string
}) => {
  const test = { ...payload }
  isLoading.value = true
  await deleteOnePermission({
    action: payload.v2_action,
    object: payload.v1_object,
    subject: payload.subject,
  })
  // open.value = false;
  const filteredPermissions = roleState.value.permissions.filter((permission) => {
    const test =
      permission.v1_object == payload.v1_object && permission.v2_action == payload.v2_action

    return !(permission.v1_object == payload.v1_object && permission.v2_action == payload.v2_action)
  })
  roleState.value.permissions = filteredPermissions

  toast.success('La permission a bien été supprimée')
  isLoading.value = false
}

const open = ref(false)
const contentModalAction = ref<'SHOW' | 'UPDATE' | 'DELETE'>()

const copy = (id: string) => {
  navigator.clipboard.writeText(id)
  toast.success('ID copié dans le presse-papier')
}

const showState = () => {
  const test = { ...roleState.value }
  const testB = toRaw(roleState.value)
}

// onBeforeMount(async () => {
//     const res = await fetchAdminPoliciesByRoleId(props.role.id);
//     roleState.value.permissions = res!.map(permission => {
//         return {
//             // v1: permission.object,
//             // v2: permission.action
//             subject: permission.subject,
//             v1_object: permission.object,
//             v2_action: permission.action

//         } as PermissionDefaultResponse
//     });
//     isFetched.value = true;

// })

// const test = ref()

watch(
  open,
  async (n, o) => {
    const res = await fetchAdminPoliciesByRoleId(props.role.id)
    roleState.value.permissions = res!.items.map((permission) => {
      return {
        // v1: permission.object,
        // v2: permission.action
        subject: permission.subject,
        v1_object: permission.object,
        v2_action: permission.action,
      } as PermissionDefaultResponse
    })
    isFetched.value = true
  },
  { immediate: true },
)
</script>
