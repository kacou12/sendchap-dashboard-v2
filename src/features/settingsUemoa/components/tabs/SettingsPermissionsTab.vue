<template>
  <div class="mt-4 space-y-5">
    <!-- ── Permissions matrix ────────────────────────────────────────────────── -->
    <section class="cardContainer">
      <div class="flex items-center justify-between mb-1">
        <div>
          <h2 class="text-base font-semibold text-gray-900">Configuration des permissions</h2>
          <p class="text-sm text-muted-foreground mt-0.5">
            Définissez les permissions pour chaque rôle du système
          </p>
        </div>
        <div class="flex items-center gap-2">
          <span class="text-sm text-gray-500">Rôle :</span>
          <CommonSelect
            v-model="selectedRole"
            title="Rôle"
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

      <!-- ── Two-pane layout ────────────────────────────────────────────────── -->
      <div class="flex border border-gray-200 rounded-xl overflow-hidden min-h-125">

        <!-- Left panel : module list -->
        <aside class="w-60 shrink-0 border-r border-gray-200 overflow-y-auto bg-gray-50/50">
          <div
            v-for="mod in modulesUemoa"
            :key="mod.id"
            class="flex items-center justify-between px-4 py-3 cursor-pointer border-b border-gray-100 transition-colors"
            :class="
              selectedModuleId === mod.id
                ? 'bg-white border-l-2 border-l-primary'
                : 'hover:bg-white border-l-2 border-l-transparent'
            "
            @click="selectedModuleId = mod.id"
          >
            <span class="text-sm font-medium text-gray-800 truncate">{{ mod.name }}</span>
            <span
              class="ml-2 text-xs font-bold shrink-0 tabular-nums"
              :class="
                grantedCount(mod.id) === totalNonDefaultCount(mod.id) && totalNonDefaultCount(mod.id) > 0
                  ? 'text-emerald-600'
                  : grantedCount(mod.id) > 0
                    ? 'text-primary'
                    : 'text-gray-400'
              "
            >
              {{ grantedCount(mod.id) }}/{{ permissionsByModule(mod.id).length }}
            </span>
          </div>
        </aside>

        <!-- Right panel : permissions for selected module -->
        <div class="flex-1 overflow-y-auto">
          <div v-if="selectedModule" class="p-5">
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-sm font-semibold text-gray-900">{{ selectedModule.name }}</h3>
              <div class="flex items-center gap-3">
                <button
                  class="text-xs text-primary hover:underline"
                  @click="grantAll"
                >
                  Tout accorder
                </button>
                <span class="text-gray-300 text-xs">|</span>
                <button
                  class="text-xs text-red-500 hover:underline"
                  @click="revokeAll"
                >
                  Tout révoquer
                </button>
              </div>
            </div>

            <div class="space-y-1">
              <div
                v-for="perm in selectedModulePermissions"
                :key="perm.id"
                class="flex items-start gap-3 p-3 rounded-lg transition-colors"
                :class="perm.is_default ? 'bg-gray-50/80' : 'hover:bg-gray-50'"
              >
                <Checkbox
                  :checked="isGranted(perm.id)"
                  :disabled="!!perm.is_default"
                  class="mt-0.5 shrink-0"
                  @update:checked="(v: boolean) => togglePermission(perm.id, v)"
                />
                <div class="flex-1 min-w-0">
                  <div class="flex items-center gap-2 flex-wrap">
                    <p class="text-sm font-medium text-gray-900">{{ perm.name }}</p>
                    <span
                      v-if="perm.is_default"
                      class="text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-gray-200 text-gray-500"
                    >
                      Défaut
                    </span>
                  </div>
                  <p class="text-xs text-muted-foreground mt-0.5">{{ perm.description }}</p>
                  <div class="flex items-center gap-1.5 mt-1.5">
                    <span
                      class="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded"
                      :class="actionColor(perm.v2_action)"
                    >
                      {{ perm.v2_action }}
                    </span>
                    <span class="text-[10px] font-mono text-gray-400 truncate">
                      {{ perm.v1_object }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div v-else class="flex items-center justify-center h-full text-sm text-muted-foreground">
            Sélectionnez un module
          </div>
        </div>
      </div>

      <!-- Save -->
      <section class="flex justify-end mt-5">
        <button
          class="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
          @click="savePermissions"
        >
          <Save class="w-4 h-4" />
          Enregistrer les permissions
        </button>
      </section>
    </section>

    <!-- ── Roles summary ─────────────────────────────────────────────────────── -->
    <section class="cardContainer">
      <h2 class="text-base font-semibold text-gray-900">Résumé des rôles</h2>
      <p class="text-sm text-muted-foreground mt-0.5">Aperçu rapide des permissions par rôle</p>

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
          <div class="h-1.5 rounded-full bg-gray-100 overflow-hidden">
            <div
              class="h-full rounded-full transition-all duration-300"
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
import { ROLES_CONFIG } from '../../services/settings-uemoa-constants'
import { permissionsUemoa, modulesUemoa } from '@/core/permissions/uemoa/permission-uemoa.constants'

// ─── Role selector ────────────────────────────────────────────────────────────

const selectedRole = ref('administrateur')

const roleOptions = ROLES_CONFIG.map((r) => ({ name: r.label, value: r.id }))

const activeRoleConfig = computed(() => ROLES_CONFIG.find((r) => r.id === selectedRole.value))

// ─── Module selector ──────────────────────────────────────────────────────────

const selectedModuleId = ref<number>(1)

const selectedModule = computed(() =>
  modulesUemoa.value.find((m) => m.id === selectedModuleId.value),
)

// ─── Permissions helpers ──────────────────────────────────────────────────────

function permissionsByModule(moduleId: number) {
  return permissionsUemoa.value.filter((p) => p.moduleId === moduleId)
}

const selectedModulePermissions = computed(() => permissionsByModule(selectedModuleId.value))

// ─── Permissions state : roleId → Set<permissionId> ──────────────────────────

const defaultPermIds = computed(() =>
  new Set(permissionsUemoa.value.filter((p) => p.is_default).map((p) => p.id)),
)

function buildInitialGranted(allPerms: boolean, allowedModules: number[] = []): string[] {
  if (allPerms) return permissionsUemoa.value.map((p) => p.id)
  const ids: string[] = []
  permissionsUemoa.value.forEach((p) => {
    if (p.is_default) { ids.push(p.id); return }
    if (allowedModules.includes(p.moduleId)) ids.push(p.id)
  })
  return ids
}

const permissionsState = ref<Record<string, Set<string>>>({
  // super_admin: toutes les permissions
  super_admin: new Set(buildInitialGranted(true)),
  // administrateur: toutes sauf DELETE sur rôles/pays/hors-UEMOA
  administrateur: new Set(
    permissionsUemoa.value
      .filter((p) => !(p.v2_action === 'DELETE' && [13, 14, 17].includes(p.moduleId)))
      .map((p) => p.id),
  ),
  // manager: lecture + export (GET/POST listing) + is_default
  manager: new Set(
    permissionsUemoa.value
      .filter(
        (p) =>
          p.is_default ||
          (p.v2_action === 'GET' && [1, 2, 3, 4, 5, 6, 7, 8].includes(p.moduleId)) ||
          (p.v2_action === 'POST' && [3, 15].includes(p.moduleId)),
      )
      .map((p) => p.id),
  ),
  // agent: is_default + voir/créer transactions + voir utilisateurs
  agent: new Set(buildInitialGranted(false, [3, 2])),
  // lecteur: is_default + voir dashboard/transactions/overview/rapports
  lecteur: new Set(
    permissionsUemoa.value
      .filter(
        (p) =>
          p.is_default ||
          (p.v2_action === 'GET' && [1, 3, 4, 5, 6].includes(p.moduleId)) ||
          (p.v2_action === 'POST' && p.moduleId === 3),
      )
      .map((p) => p.id),
  ),
})

function isGranted(permId: string): boolean {
  return permissionsState.value[selectedRole.value]?.has(permId) ?? false
}

function togglePermission(permId: string, value: boolean) {
  const set = permissionsState.value[selectedRole.value]
  if (!set) return
  if (value) set.add(permId)
  else set.delete(permId)
}

function grantAll() {
  const set = permissionsState.value[selectedRole.value]
  if (!set) return
  selectedModulePermissions.value.forEach((p) => set.add(p.id))
}

function revokeAll() {
  const set = permissionsState.value[selectedRole.value]
  if (!set) return
  selectedModulePermissions.value.forEach((p) => {
    if (!p.is_default) set.delete(p.id)
  })
}

// ─── Module badge counts ──────────────────────────────────────────────────────

function grantedCount(moduleId: number): number {
  const set = permissionsState.value[selectedRole.value]
  if (!set) return 0
  return permissionsByModule(moduleId).filter((p) => set.has(p.id)).length
}

function totalNonDefaultCount(moduleId: number): number {
  return permissionsByModule(moduleId).filter((p) => !p.is_default).length
}

// ─── HTTP action badge color ──────────────────────────────────────────────────

function actionColor(action: string): string {
  const map: Record<string, string> = {
    GET: 'bg-blue-50 text-blue-600',
    POST: 'bg-emerald-50 text-emerald-600',
    PUT: 'bg-amber-50 text-amber-600',
    PATCH: 'bg-orange-50 text-orange-600',
    DELETE: 'bg-red-50 text-red-600',
  }
  return map[action] ?? 'bg-gray-100 text-gray-500'
}

// ─── Role summaries ───────────────────────────────────────────────────────────

const roleSummaries = computed(() => {
  const total = permissionsUemoa.value.length
  return ROLES_CONFIG.map((role) => {
    const set = permissionsState.value[role.id]
    const granted = set ? set.size : 0
    return {
      role: role.name,
      label: role.label,
      description: role.description,
      color: role.color,
      percentage: total > 0 ? Math.round((granted / total) * 100) : 0,
      granted,
      total,
    }
  })
})

// ─── Save ─────────────────────────────────────────────────────────────────────

function savePermissions() {
  const granted = [...(permissionsState.value[selectedRole.value] ?? [])]
  // TODO: appel API PUT /admin/api/v1/settings/permissions
  console.log('Save permissions', selectedRole.value, granted)
}
</script>
