<template>
  <div class="mt-4 space-y-5">
    <!-- Permissions matrix -->
    <section class="cardContainer">
      <div class="flex items-center justify-between mb-1">
        <div>
          <h2 class="text-base font-semibold text-gray-900">Configuration des permissions</h2>
          <p class="text-sm text-muted-foreground mt-0.5">
            Definissez les permissions pour chaque role du systeme
          </p>
        </div>
        <div class="flex items-center gap-2">
          <span class="text-sm text-gray-500">Role:</span>
          <CommonSelect
            v-model="selectedRole"
            title="Role"
            border-color="border-neutral-60"
            :elements="roleOptions"
          />
        </div>
      </div>

      <div class="h-px bg-neutral-70 my-5"></div>

      <!-- Active role banner -->
      <section
        v-if="activeRoleConfig"
        class="flex items-center gap-3 p-3.5 rounded-xl border mb-5"
        :style="{
          borderColor: activeRoleConfig.color + '40',
          backgroundColor: activeRoleConfig.color + '10',
        }"
      >
        <span
          class="w-3 h-3 rounded-full shrink-0"
          :style="{ backgroundColor: activeRoleConfig.color }"
        ></span>
        <div>
          <p class="text-sm font-semibold" :style="{ color: activeRoleConfig.color }">
            {{ activeRoleConfig.label }}
          </p>
          <p class="text-xs" :style="{ color: activeRoleConfig.color + 'aa' }">
            {{ activeRoleConfig.description }}
          </p>
        </div>
      </section>

      <!-- Matrix table -->
      <section class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-gray-200">
              <th class="text-left py-3 px-3 text-xs font-semibold text-gray-500 uppercase tracking-wide w-64">
                Module
              </th>
              <th
                v-for="action in PERMISSION_ACTIONS"
                :key="action.key"
                class="text-center py-3 px-3 text-xs font-semibold text-gray-500 uppercase tracking-wide"
              >
                {{ action.label }}
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100">
            <tr
              v-for="module in currentModules"
              :key="module.module_id"
              class="hover:bg-gray-50/50 transition-colors"
            >
              <td class="py-3 px-3">
                <p class="font-medium text-gray-900">{{ module.module_label }}</p>
                <p class="text-xs text-muted-foreground">{{ module.module_description }}</p>
              </td>
              <td
                v-for="action in PERMISSION_ACTIONS"
                :key="action.key"
                class="py-3 px-3 text-center"
              >
                <Checkbox
                  :checked="(module as any)[action.key]"
                  @update:checked="(val: boolean) => togglePermission(module.module_id, action.key, val)"
                  class="mx-auto"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <!-- Save -->
      <section class="flex justify-end mt-6">
        <button
          class="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
          @click="savePermissions"
        >
          <Save class="w-4 h-4" />
          Enregistrer les permissions
        </button>
      </section>
    </section>

    <!-- Roles summary -->
    <section class="cardContainer">
      <h2 class="text-base font-semibold text-gray-900">Resume des roles</h2>
      <p class="text-sm text-muted-foreground mt-0.5">Apercu rapide des permissions par role</p>

      <div class="h-px bg-neutral-70 my-5"></div>

      <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div
          v-for="summary in roleSummaries"
          :key="summary.role"
          class="p-4 rounded-xl border border-gray-100 bg-white space-y-3"
        >
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <span
                class="w-2.5 h-2.5 rounded-full shrink-0"
                :style="{ backgroundColor: summary.color }"
              ></span>
              <span class="text-sm font-semibold text-gray-900">{{ summary.label }}</span>
            </div>
            <span class="text-xs font-bold text-gray-500">{{ summary.percentage }}%</span>
          </div>
          <p class="text-xs text-muted-foreground">{{ summary.description }}</p>
          <!-- Progress bar -->
          <div class="h-1.5 rounded-full bg-gray-100 overflow-hidden">
            <div
              class="h-full rounded-full transition-all"
              :style="{ width: summary.percentage + '%', backgroundColor: summary.color }"
            ></div>
          </div>
          <p class="text-xs text-muted-foreground">
            {{ summary.granted }} permissions sur {{ summary.total }}
          </p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Save } from 'lucide-vue-next'
import { Checkbox } from '@/shared/components/ui/checkbox'
import CommonSelect from '@/shared/components/common/commonSelect.vue'
import {
  ROLES_CONFIG,
  SETTINGS_PERMISSIONS_MOCK,
  getRoleSummaries,
} from '../../services/settings-uemoa-constants'
import type { ModulePermission } from '../../services/settings-uemoa-type'

// ─── Permission actions config ────────────────────────────────────────────────

const PERMISSION_ACTIONS: { key: keyof ModulePermission; label: string }[] = [
  { key: 'voir', label: 'Voir' },
  { key: 'creer', label: 'Creer' },
  { key: 'modifier', label: 'Modifier' },
  { key: 'supprimer', label: 'Supprimer' },
  { key: 'exporter', label: 'Exporter' },
]

// ─── Role selector ────────────────────────────────────────────────────────────

const selectedRole = ref('administrateur')

const roleOptions = ROLES_CONFIG.map((r) => ({ name: r.label, value: r.id }))

const activeRoleConfig = computed(() => ROLES_CONFIG.find((r) => r.id === selectedRole.value))

// ─── Permissions state ────────────────────────────────────────────────────────

const permissionsState = ref(
  Object.fromEntries(
    Object.entries(SETTINGS_PERMISSIONS_MOCK).map(([role, perms]) => [
      role,
      perms.modules.map((m) => ({ ...m })),
    ]),
  ),
)

const currentModules = computed<ModulePermission[]>(
  () => permissionsState.value[selectedRole.value] ?? [],
)

function togglePermission(moduleId: string, action: keyof ModulePermission, value: boolean) {
  const modules = permissionsState.value[selectedRole.value]
  if (!modules) return
  const module = modules.find((m) => m.module_id === moduleId)
  if (module) {
    ;(module as any)[action] = value
  }
}

// ─── Summary ──────────────────────────────────────────────────────────────────

const roleSummaries = computed(() => getRoleSummaries())

// ─── Save ─────────────────────────────────────────────────────────────────────

function savePermissions() {
  // TODO: call update permissions API
  console.log('Save permissions', selectedRole.value, currentModules.value)
}
</script>
