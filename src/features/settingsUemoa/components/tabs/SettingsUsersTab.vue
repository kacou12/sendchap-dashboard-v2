<template>
  <div class="mt-4 space-y-5">
    <!-- Roles disponibles -->
    <section class="cardContainer">
      <h2 class="text-base font-semibold text-gray-900">Roles disponibles</h2>
      <p class="text-sm text-muted-foreground mt-0.5">Liste des roles et permissions du systeme</p>

      <div class="h-px bg-neutral-70 my-5"></div>

      <div class="grid grid-cols-2 md:grid-cols-3 gap-3">
        <div
          v-for="role in ROLES_CONFIG"
          :key="role.id"
          class="p-4 rounded-xl border border-gray-100 bg-white hover:border-gray-200 transition-colors"
        >
          <div class="flex items-center gap-2 mb-1.5">
            <span
              class="w-2.5 h-2.5 rounded-full shrink-0"
              :style="{ backgroundColor: role.color }"
            ></span>
            <span class="text-sm font-semibold text-gray-900">{{ role.label }}</span>
          </div>
          <p class="text-xs text-muted-foreground">{{ role.description }}</p>
        </div>
      </div>
    </section>

    <!-- Users table -->
    <section class="cardContainer">
      <div class="flex items-center justify-between mb-1">
        <div>
          <h2 class="text-base font-semibold text-gray-900">Utilisateurs et roles</h2>
          <p class="text-sm text-muted-foreground mt-0.5">Gerez les roles des utilisateurs de la plateforme</p>
        </div>
        <button
          class="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
          @click="openAddModal"
        >
          <Plus class="w-4 h-4" />
          Ajouter un utilisateur
        </button>
      </div>

      <div class="h-px bg-neutral-70 my-5"></div>

      <!-- Table -->
      <section class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-gray-100">
              <th class="text-left py-3 px-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Utilisateur
              </th>
              <th class="text-left py-3 px-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Pays
              </th>
              <th class="text-left py-3 px-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Role
              </th>
              <th class="text-left py-3 px-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Statut
              </th>
              <th class="py-3 px-2"></th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50">
            <tr v-for="user in users" :key="user.id" class="hover:bg-gray-50/50 transition-colors">
              <!-- User -->
              <td class="py-3 px-2">
                <div>
                  <p class="font-medium text-gray-900">{{ user.full_name }}</p>
                  <p class="text-xs text-muted-foreground">{{ user.email }}</p>
                </div>
              </td>

              <!-- Flag -->
              <td class="py-3 px-2">
                <img
                  :src="`https://flagcdn.com/w20/${user.country_iso}.png`"
                  :alt="user.country_iso"
                  class="w-6 h-4 object-cover rounded-sm"
                />
              </td>

              <!-- Role badge -->
              <td class="py-3 px-2">
                <span
                  class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border"
                  :style="getRoleBadgeStyle(user.role)"
                >
                  {{ user.role_label }}
                </span>
              </td>

              <!-- Status badge -->
              <td class="py-3 px-2">
                <span
                  class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                  :class="
                    user.status === 'actif'
                      ? 'bg-green-50 text-green-700 border border-green-200'
                      : 'bg-gray-100 text-gray-500 border border-gray-200'
                  "
                >
                  {{ user.status === 'actif' ? 'Actif' : 'Inactif' }}
                </span>
              </td>

              <!-- Actions -->
              <td class="py-3 px-2">
                <div class="flex items-center gap-2">
                  <button
                    class="p-1.5 rounded-md hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors"
                    @click="editUser(user)"
                  >
                    <Pencil class="w-4 h-4" />
                  </button>
                  <button
                    class="p-1.5 rounded-md hover:bg-red-50 text-gray-500 hover:text-red-600 transition-colors"
                    @click="deleteUser(user.id)"
                  >
                    <Trash2 class="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Plus, Pencil, Trash2 } from 'lucide-vue-next'
import { ROLES_CONFIG, SETTINGS_USERS_MOCK } from '../../services/settings-uemoa-constants'
import type { SettingsUser, UserRoleName } from '../../services/settings-uemoa-type'

const users = ref<SettingsUser[]>(SETTINGS_USERS_MOCK.map((u) => ({ ...u })))

function getRoleBadgeStyle(role: UserRoleName) {
  const roleConfig = ROLES_CONFIG.find((r) => r.name === role)
  const color = roleConfig?.color ?? '#6b7280'
  return {
    color,
    borderColor: color + '40',
    backgroundColor: color + '10',
  }
}

function openAddModal() {
  // TODO: open add user modal
  console.log('Add user')
}

function editUser(user: SettingsUser) {
  // TODO: open edit user modal
  console.log('Edit user', user)
}

function deleteUser(id: string) {
  // TODO: confirm + call delete API
  users.value = users.value.filter((u) => u.id !== id)
}
</script>
