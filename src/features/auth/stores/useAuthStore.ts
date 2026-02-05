import { AppRoute } from '@/core/constants/app-route'
import type { AdminPolicyResponse, AuthResponse } from '@/features/auth/services/auth-type'
import { getPermissionInfo, type Permission } from '@/core/constants/permission-constants'
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useAuthStore = defineStore(
  'auth',
  () => {
    const user = ref<AuthResponse | null>(null)
    const userPolicies = ref<AdminPolicyResponse[] | null>([])

    const setUser = (userData: AuthResponse) => {
      user.value = userData
    }

    const hasEuropeAuthority = computed(() => {
      return true
    })
    const hasAmericaAuthority = computed(() => {
      return true
    })

    // const findPermissionRouteName = () => {
    //   const permissionData = getPermissionInfo({ v1: permission.object, v2: permission.action })
    //   return permissions.value.find(
    //     (p) => p.route_name === permissionData?.route_name,
    //   )
    // }

    const hasActionPermission = (payload: { v1_object: string; v2_action: string }) => {
      const permissionsData = userPolicies.value?.map((p) =>
        getPermissionInfo({ v1: p.object, v2: p.action }),
      ) as Permission[]

      console.log('super admin : ', isSuperAdmin.value)
      if (isSuperAdmin.value) {
        return true
      }

      return permissionsData.some(
        (p) => p.v1_object === payload.v1_object && p.v2_action === payload.v2_action,
      )
    }

    const hasAuthority = (routeName: string): boolean => {
      if (isSuperAdmin.value) {
        return true
      }
      const permissionsData = userPolicies.value?.map((p) =>
        getPermissionInfo({ v1: p.object, v2: p.action }),
      ) as Permission[]
      let current_route_v1_object = null
      for (const key in AppRoute) {
        const routeKey = key as keyof typeof AppRoute
        if (Object.prototype.hasOwnProperty.call(AppRoute, routeKey)) {
          if (AppRoute[routeKey].name === routeName && AppRoute[routeKey].v1_object != null) {
            current_route_v1_object = AppRoute[routeKey].v1_object
          }
        }
      }
      return permissionsData.some(
        (p) =>
          p.route_name === routeName ||
          (current_route_v1_object != null && p.v1_object === current_route_v1_object),
      )
    }

    const isSuperAdmin = computed(() => {
      return user.value?.role_name === 'super_admin'
    })

    const setAdminPolicies = (policies: AdminPolicyResponse[]) => {
      userPolicies.value = policies
    }

    const fullName = () => {
      return `${user.value?.firstname} ${user.value?.lastname}`
    }

    const logout = () => {
      user.value = null
      //   t    oken.value = null
    }

    return {
      setUser,
      logout,
      fullName,
      user,
      setAdminPolicies,
      userPolicies,
      isSuperAdmin,
      hasAuthority,
      hasActionPermission,
      hasEuropeAuthority, // TODO: remove
      hasAmericaAuthority, // TODO: remove
    }
  },
  {
    persist: {
      storage: localStorage,
    },
  },
)
