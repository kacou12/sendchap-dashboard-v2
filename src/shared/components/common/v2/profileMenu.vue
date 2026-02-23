<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child>
      <div class="cursor-pointer">
        <div class="flex items-center justify-between">
          <section class="flex gap-1 flex-1 min-w-0">
            <img
              src="/src/assets/images/avatar/avatar108.png"
              alt="User"
              class="w-10 h-10 rounded-full mr-2 shrink-0"
            />
            <div
              class="overflow-hidden transition-all duration-300 ease-in-out min-w-0 max-w-xs opacity-100 delay-500"
            >
              <div class="whitespace-nowrap">
                <p class="text-sm text-black font-medium truncate">{{ fullName() }}</p>
                <p class="text-xs text-neutral-30 truncate">
                  {{ user?.email }}
                </p>
              </div>
            </div>
          </section>

          <!-- <div
            class="shrink-0 transition-all duration-300 ease-in-out max-w-xs opacity-100 delay-500"
          >
            <ChevronsUpDown class="w-4 h-4 text-neutral-30" />
          </div> -->
        </div>
      </div>
    </DropdownMenuTrigger>
    <DropdownMenuContent class="w-56" align="start" side="top">
      <DropdownMenuLabel class="font-normal">
        <div class="flex flex-col space-y-1">
          <p class="text-sm font-medium leading-none">{{ fullName() }}</p>
          <p class="text-xs leading-none text-muted-foreground">{{ user?.email }}</p>
        </div>
      </DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuGroup>
        <DropdownMenuItem class="cursor-pointer">
          <User class="mr-2 h-4 w-4" />
          <span>Profil</span>
        </DropdownMenuItem>
        <DropdownMenuItem class="cursor-pointer">
          <Settings class="mr-2 h-4 w-4" />
          <span>Paramètres</span>
        </DropdownMenuItem>
        <DropdownMenuItem class="cursor-pointer" @click="handleRegionSelection">
          <Globe class="mr-2 h-4 w-4" />
          <span>Choix de région</span>
        </DropdownMenuItem>
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuItem
        class="cursor-pointer text-red-500 focus:text-red-500"
        @click="handleLogout"
      >
        <LogOut class="mr-2 h-4 w-4" />
        <span>Déconnexion</span>
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/features/auth/stores/useAuthStore'
import { logout } from '@/features/auth/services/auth-service'
import { useLoaderStore } from '@/shared/stores/useLoaderStore'
import { AppRoute } from '@/core/constants/app-route'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/shared/components/ui/dropdown-menu'
import { User, Settings, Globe, LogOut, ChevronsUpDown } from 'lucide-vue-next'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'

const { fullName, logout: storeLogout } = useAuthStore()
const { user } = storeToRefs(useAuthStore())
const router = useRouter()
const { startLoading, stopLoading } = useLoaderStore()

function handleRegionSelection() {
  router.push({ name: AppRoute.REGION_SELECTION.name })
}

async function handleLogout() {
  startLoading()
  storeLogout()
  await logout()
  router.push({ name: AppRoute.LOGIN.name })
  stopLoading()
}
</script>
