<template>
  <header class="flex justify-between items-center">
    <div class="mb-6 space-y-1">
      <h1 class="text-md xl:text-xl font-bold font-merriweathersans leading-6 text-black">
        Modification de rôle et des permissions
      </h1>
      <p class="text-neutral-30 text-sm font-normal">Gestion de rôle et des permissions</p>
    </div>
    <div>
      <!-- <notification-icon></notification-icon> -->
    </div>
  </header>

  <div class="py-8 px-4">
    <div class="mx-auto bg-white rounded-lg shadow-md p-6">
      <h1 class="text-clamp-md font-semibold text-gray-800 mb-6">
        {{ isEditing ? 'Modifier le rôle' : 'Créer un nouveau rôle' }}
      </h1>

      <!-- Formulaire de création/modification de rôle -->
      <form @submit.prevent="saveRole" class="space-y-6" v-if="isFetched">
        <!-- Informations de base du rôle -->
        <div class="space-y-4">
          <div>
            <label for="name" class="block text-sm font-medium text-gray-700">Nom du rôle</label>
            <input
              type="text"
              id="name"
              v-model="roleState.name"
              class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              required
            />
          </div>
          <div>
            <label for="description" class="block text-sm font-medium text-gray-700"
              >Description</label
            >
            <textarea
              id="description"
              v-model="roleState.description"
              rows="3"
              class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            ></textarea>
          </div>
        </div>

        <!-- Section des permissions -->
        <div class="bg-gray-50 p-4 rounded-lg">
          <h2 class="text-lg font-medium text-gray-700 mb-4">Permissions</h2>

          <!-- Onglets des modules -->
          <div class="border-b border-gray-200">
            <nav class="flex flex-wrap -mb-px">
              <template v-for="(module, index) in filteredModules" :key="index">
                <button
                  type="button"
                  @click="activeModule = module.id"
                  class="px-4 py-2 font-medium text-sm border-b-2 whitespace-nowrap mr-2"
                  :class="
                    activeModule === module.id
                      ? 'border-indigo-500 text-indigo-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  "
                >
                  {{ module.name }}
                </button>
              </template>
            </nav>
          </div>

          <!-- Liste des permissions par module - Verticalement -->
          <div class="mt-4">
            <template v-for="module in filteredModules" :key="module.id">
              <div v-if="activeModule === module.id" class="space-y-4">
                <div class="flex items-center mb-4 p-2 rounded">
                  <input
                    type="checkbox"
                    :id="`select-all-${module.id}`"
                    :checked="isAllSelected(module.id)"
                    @change="toggleSelectAll(module.id)"
                    class="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                  />
                  <label
                    :for="`select-all-${module.id}`"
                    class="ml-2 block text-sm text-gray-700 font-medium"
                  >
                    Sélectionner toutes les permissions
                  </label>
                </div>

                <!-- Permissions verticalement -->
                <div class="space-y-3">
                  <div
                    v-for="permission in getModulePermissions(module.id)"
                    :key="permission.id"
                    class="p-3 border border-gray-200 rounded-md bg-white"
                  >
                    <div class="flex items-start">
                      <div class="flex items-center h-5 mt-1">
                        <input
                          type="checkbox"
                          :id="`permission-${permission.id}`"
                          v-model="selectedPermissions"
                          :value="permission.id"
                          class="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                        />
                      </div>
                      <div class="ml-3">
                        <label
                          :for="`permission-${permission.id}`"
                          class="block font-medium text-gray-700"
                        >
                          {{ permission.name }}
                        </label>
                        <p class="text-gray-500 text-sm mt-1">{{ permission.description }}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </template>
          </div>
        </div>

        <!-- Boutons d'action -->
        <div class="flex justify-end space-x-3 pt-4">
          <button
            type="button"
            @click="cancel"
            class="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
          >
            Annuler
          </button>
          <button
            type="submit"
            class="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700"
          >
            {{ isEditing ? 'Mettre à jour' : 'Créer' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { AppRoute } from '@/core/constants/app-route'
import { modules, permissions } from '@/core/constants/permission-constants'
import { fetchRoleById } from '@/features/admins/services/admins-service'
import type {
  AdminRoleUpdatePayload,
  PermissionRequest,
} from '@/features/admins/services/admins-type'
import { fetchAdminPoliciesByRoleId } from '@/features/auth/services/auth-service'
import type { AdminPolicyResponse } from '@/features/auth/services/auth-type'
import {
  useAddNewPermissionsToRoleMutation,
  useUpdateRoleMutation,
} from '@/shared/composables/queries/useRoleQueries'
import { useLoaderStore } from '@/shared/stores/useLoaderStore'
import { computed, onBeforeMount, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useToast } from 'vue-toastification'

// Types
interface Permission {
  id: number
  name: string
  description: string
  moduleId: number
  v1_object: string
  v2_action: string
}

interface Module {
  id: number
  name: string
}

// Router
const route = useRoute()
const router = useRouter()

// État
const isEditing = computed(() => !!route.params.id)
const roleState = ref<AdminRoleUpdatePayload>({
  name: '',
  description: '',
  permissions: [],
})
const toast = useToast()
const selectedPermissions = ref<string[]>([])
const activeModule = ref<number>(1)
const isLoading = ref<boolean>(false)
const isFetched = ref<boolean>(false)
const defaultPermissions = ref<AdminPolicyResponse[]>([])

const { mutateAsync: updateRole } = useUpdateRoleMutation()
const { mutateAsync: addNewPermissionsToRole } = useAddNewPermissionsToRoleMutation(
  route.params.id as string,
)

const { startLoading } = useLoaderStore()

// Computed properties
const getModulePermissions = (moduleId: number) => {
  return filterPermissions.value.filter((permission) => permission.moduleId === moduleId)
}

const isAllSelected = (moduleId: number) => {
  const modulePermissionIds = getModulePermissions(moduleId).map((p) => p.id)
  return modulePermissionIds.every((id) => selectedPermissions.value.includes(id))
}

// Méthodes
const toggleSelectAll = (moduleId: number) => {
  const modulePermissionIds = getModulePermissions(moduleId).map((p) => p.id)

  if (isAllSelected(moduleId)) {
    // Désélectionner toutes les permissions du module
    selectedPermissions.value = selectedPermissions.value.filter(
      (id) => !modulePermissionIds.includes(id),
    )
  } else {
    // Sélectionner toutes les permissions du module
    const currentSelected = new Set(selectedPermissions.value)
    modulePermissionIds.forEach((id) => currentSelected.add(id))
    selectedPermissions.value = Array.from(currentSelected)
  }
}

const saveRole = async () => {
  let filteredPermissions = filterPermissions.value.filter((permission) =>
    selectedPermissions.value.includes(permission.id),
  )

  const mappedPermissions = filteredPermissions.map((permission) => {
    return {
      v2: permission.v2_action,
      v1: permission.v1_object,
    } as PermissionRequest
  })

  try {
    startLoading()
    await Promise.all([
      updateRole({
        name: roleState.value.name!,
        description: roleState.value.description!,
        id: route.params.id as string,
      }),
      addNewPermissionsToRole([...mappedPermissions]),
    ])

    router.push({ name: AppRoute.ADMIN_ROLES_MANAGEMENT.name })
    toast.success(`Le rôle a bien été modifié`)
  } catch (err) {
    // console.log(err);
  }
}

const cancel = () => {
  router.push('/roles')
}

const filterPermissions = computed(() => {
  if (defaultPermissions.value.length == 0) return []

  return permissions.value.filter((permission) => {
    return !defaultPermissions.value.some(
      (p) => p.object == permission.v1_object && p.action == permission.v2_action,
    )
  })
})

const filteredModules = computed(() => {
  return modules.value.filter((module) => {
    return filterPermissions.value.some((permission) => permission.moduleId == module.id)
  })
})

onBeforeMount(async () => {
  const [rolesResponse, permissionsResponse] = await Promise.all([
    fetchRoleById(route.params.id as string),
    fetchAdminPoliciesByRoleId(route.params.id as string),
  ])

  defaultPermissions.value = permissionsResponse!.items
  roleState.value = rolesResponse!
  isFetched.value = true
})
</script>
