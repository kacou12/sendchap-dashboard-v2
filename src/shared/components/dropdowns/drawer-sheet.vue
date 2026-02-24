<template>
  <Sheet>
    <SheetTrigger>
      <button
        data-drawer-target="logo-sidebar"
        data-drawer-toggle="logo-sidebar"
        aria-controls="logo-sidebar"
        type="button"
        class="inline-flex items-center p-2 text-sm text-primary-50 rounded-lg xl:hidden hover:bg-primary-60 focus:outline-none focus:ring-2 focus:ring-gray-200"
      >
        <span class="sr-only">Open sidebar</span>
        <svg
          class="w-6 h-6"
          aria-hidden="true"
          fill="currentColor"
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            clip-rule="evenodd"
            fill-rule="evenodd"
            d="M2 4.75A.75.75 0 012.75 4h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 4.75zm0 10.5a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5h-7.5a.75.75 0 01-.75-.75zM2 10a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 10z"
          ></path>
        </svg>
      </button>
    </SheetTrigger>
    <SheetContent side="left" class="p-0 w-4/5 sm:w-4/3">
      <div class="h-full flex flex-col">
        <!-- Logo et sélection du pays -->
        <section class="p-5">
          <div class="flex items-center mb-4">
            <!-- <img src="" alt="Logo" class="w-10 h-10 mr-2" /> -->
            <img :src="mini_app_icons" alt="Logo" class="w-10 h-10 mr-2" />
            <div>
              <h2 class="font-medium text-sm">Send Chap</h2>
              <p class="text-xs text-neutral-30">Espace administration</p>
            </div>
          </div>

          <!-- Bouton sélection du pays -->
          <CountrySelect></CountrySelect>

          <hr class="mt-3" />
        </section>

        <!-- menus -->
        <section class="flex flex-col justify-between flex-1 overflow-y-auto">
          <main class="flex-1 flex flex-col justify-between">
            <!-- Menu principal -->
            <section class="px-5 pb-4 pt-2">
              <p class="text-xs font-medium text-neutral-30 mb-2.5">PRINCIPAL</p>
              <ul class="space-y-2 font-medium">
                <!-- Dashboard -->
                <li class="items-center flex" v-for="routeLine in filteredRouteMainLinesByRoleAuth">
                  <div class="w-full" v-if="routeLine.has_children">
                    <MenuDropdownSideBar :title="routeLine.title" :icon="routeLine.iconLucid">
                      <div class="ml-2">
                        <li
                          class="items-center flex transition-all duration-300 ease-in-out my-1"
                          v-for="routeRequestLine in routeLine.sub_routes.filter(
                            (route) => route.show,
                          )"
                        >
                          <SheetClose class="w-full">
                            <router-link
                              :to="{ name: routeRequestLine.name }"
                              class="flex items-center p-2 w-full text-[#666666] rounded-lg hover:ml-1 relative hover:text-primary-50 overflow-hidden transition-all duration-500 group cursor-pointer"
                              :class="[
                                $route.name === routeRequestLine.name
                                  ? 'bg-neutral-80  text-primary-50  '
                                  : 'text-neutral-20',
                              ]"
                            >
                              <!-- <path v-if="routeRequestLine.icon2" :d="routeRequestLine.icon2" /> -->

                              <svg
                                :class="[
                                  $route.name === routeRequestLine.name
                                    ? 'text-primary'
                                    : 'text-neutral-20',
                                ]"
                                class="w-5 h-5 transition duration-300 group-hover:text-primary-50"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  v-for="icon in routeRequestLine.icons"
                                  :key="icon"
                                  :d="icon"
                                />
                              </svg>
                              <span
                                aria-hidden="true"
                                class="bg-gray-100 absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 z-[-1]"
                              ></span>
                              <span class="ml-3 text-sm">{{ routeRequestLine.title }}</span>
                            </router-link>
                          </SheetClose>
                        </li>
                      </div>
                    </MenuDropdownSideBar>
                  </div>

                  <SheetClose v-else class="w-full">
                    <router-link
                      :to="{ name: routeLine.name }"
                      class="flex items-center p-2 w-full rounded-lg hover:ml-1 relative overflow-hidden hover:text-primary-50 transition-all duration-500 group cursor-pointer"
                      :class="[
                        $route.name === routeLine.name
                          ? 'bg-neutral-80 , text-neutral-10'
                          : 'text-neutral-20',
                      ]"
                    >
                      <svg
                        :class="[
                          $route.name === routeLine.name ? 'text-primary' : 'text-neutral-20',
                        ]"
                        class="w-5 h-5 transition duration-300 group-hover:text-primary-50"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path v-for="icon in routeLine.icons" :key="icon" :d="icon" />
                      </svg>
                      <span
                        aria-hidden="true"
                        class="bg-gray-100 absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 z-[-1]"
                      ></span>
                      <span class="ml-3 text-sm text-left">{{ routeLine.title }}</span>
                    </router-link>
                  </SheetClose>
                </li>
                <!-- common route auth -->
                <li class="items-center flex" v-for="routeLine in routeCommonAuthLines">
                  <div
                    v-if="$route.name === routeLine.name"
                    class="h-5 absolute -left-1 w-2 rounded-xl bg-primary-50"
                  ></div>
                  <SheetClose class="w-full">
                    <!-- <router-link tag="div" :to="{ name: routeLine.name }"
                                            class=" flex items-center p-2 w-full cursor-pointer rounded-lg transition duration-300 hover:text-primary-50 hover:bg-gray-100 group"
                                            :class="[$route.name === routeLine.name ? 'bg-neutral-80 , text-neutral-10' : 'text-neutral-20']">
                                            <svg :class="[$route.name === routeLine.name ? 'text-primary' : 'text-neutral-20']"
                                                class="w-5 h-5 transition duration-300 group-hover:text-primary-50"
                                                viewBox="0 0 24 24" fill="currentColor"
                                                xmlns="http://www.w3.org/2000/svg">
                                                <path :d="routeLine.icon" />
                                            </svg>
                                            <span class=" ml-3 text-sm">{{ routeLine.title }}</span>
                                        </router-link> -->
                    <router-link
                      :to="{ name: routeLine.name }"
                      class="flex items-center p-2 w-full rounded-lg hover:ml-1 relative overflow-hidden hover:text-primary-50 transition-all duration-500 group cursor-pointer"
                      :class="[
                        $route.name === routeLine.name
                          ? 'bg-neutral-80 , text-neutral-10'
                          : 'text-neutral-20',
                      ]"
                    >
                      <svg
                        :class="[
                          $route.name === routeLine.name ? 'text-primary' : 'text-neutral-20',
                        ]"
                        class="w-5 h-5 transition duration-300 group-hover:text-primary-50"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path :d="routeLine.icon" />
                      </svg>
                      <span
                        aria-hidden="true"
                        class="bg-gray-100 absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 z-[-1]"
                      ></span>
                      <span class="ml-3 text-sm text-left">{{ routeLine.title }}</span>
                    </router-link>
                  </SheetClose>
                </li>
              </ul>
            </section>
            <!-- menu autre -->
            <section class="px-5 pb-4" v-if="isSuperAdmin">
              <p class="text-xs font-medium text-neutral-30 mb-2.5">AUTRES</p>
              <ul class="space-y-2 font-medium">
                <!-- Administration -->
                <!-- <li class="items-center flex" v-for="routeLine in routeOtherLines">
                                    <div v-if="$route.name === routeLine.name"
                                        class="h-5 absolute -left-1 w-2 rounded-xl bg-primary-50">
                                    </div>
                                    <SheetClose>


                                        <router-link :to="{ name: routeLine.name }" class="flex items-center p-2 w-full cursor-pointer rounded-lg transition duration-300 hover:text-primary-50 
                   hover:bg-gray-100 group"
                                            :class="[$route.name === routeLine.name ? 'bg-neutral-80 , text-neutral-10' : 'text-neutral-20']">
                                            <svg :class="[$route.name === routeLine.name ? 'text-primary' : 'text-neutral-20']"
                                                class="w-5 h-5 transition duration-300 group-hover:text-primary-50"
                                                viewBox="0 0 24 24" fill="currentColor"
                                                xmlns="http://www.w3.org/2000/svg">
                                                <path :d="routeLine.icon"></path>
                                            </svg>
                                            <span class="ml-3 text-sm">{{ routeLine.title }}</span>
                                        </router-link>
                                    </SheetClose>
                                </li> -->
                <!-- Fin Administration -->

                <MenuDropdownSideBar title="Paramètres" :icon="AppWindow">
                  <div class="ml-5">
                    <li
                      class="items-center flex transition-all duration-300 ease-in-out my-1"
                      v-for="routeRequestLine in routeParametersLines"
                    >
                      <SheetClose>
                        <router-link
                          :to="{ name: routeRequestLine.name }"
                          class="flex items-center p-2 w-full text-[#666666] rounded-lg hover:ml-1 relative hover:text-primary-50 overflow-hidden transition-all duration-500 group cursor-pointer"
                          :class="[
                            $route.name === routeRequestLine.name
                              ? 'bg-neutral-80 , text-primary-50'
                              : 'text-neutral-20',
                          ]"
                        >
                          <svg
                            :class="[
                              $route.name === routeRequestLine.name
                                ? 'text-primary'
                                : 'text-neutral-20',
                            ]"
                            class="w-5 h-5 transition duration-300 group-hover:text-primary-50"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path :d="routeRequestLine.icon" />
                            <path v-if="routeRequestLine.icon2" :d="routeRequestLine.icon2" />
                          </svg>
                          <span
                            aria-hidden="true"
                            class="bg-gray-100 absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 z-[-1]"
                          ></span>
                          <span class="ml-3 text-sm">{{ routeRequestLine.title }}</span>
                        </router-link>
                      </SheetClose>
                    </li>
                  </div>
                </MenuDropdownSideBar>
                <MenuDropdownSideBar title="Développeurs" :icon="AppWindow">
                  <div class="ml-5">
                    <li
                      class="items-center flex transition-all duration-300 ease-in-out my-1"
                      v-for="routeRequestLine in routeDevelopersLines"
                    >
                      <SheetClose>
                        <router-link
                          :to="{ name: routeRequestLine.name }"
                          class="flex items-center p-2 w-full text-[#666666] rounded-lg hover:ml-1 relative hover:text-primary-50 transition-all overflow-hidden duration-500 group cursor-pointer"
                          :class="[
                            $route.name === routeRequestLine.name
                              ? 'bg-neutral-80 , text-primary-50'
                              : 'text-neutral-20',
                          ]"
                        >
                          <svg
                            :class="[
                              $route.name === routeRequestLine.name
                                ? 'text-primary'
                                : 'text-neutral-20',
                            ]"
                            class="w-5 h-5 transition duration-300 group-hover:text-primary-50"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path :d="routeRequestLine.icon" />
                            <path v-if="routeRequestLine.icon2" :d="routeRequestLine.icon2" />
                          </svg>
                          <span
                            aria-hidden="true"
                            class="bg-gray-100 absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 z-[-1]"
                          ></span>
                          <span class="ml-3 text-sm">{{ routeRequestLine.title }}</span>
                        </router-link>
                      </SheetClose>
                    </li>
                  </div>
                </MenuDropdownSideBar>
              </ul>
            </section>
          </main>
        </section>

        <!-- footer -->

        <div
          @click.prevent="handleLogout"
          class="p-4 border-t hover:text-red-500 hover:bg-red-100 group transition duration-300 hover:rounded-lg cursor-pointer"
        >
          <div class="flex items-center justify-between">
            <section class="flex gap-1">
              <img :src="defaultImage" alt="User" class="w-10 h-10 rounded-full mr-2" />
              <div>
                <p class="text-sm text-black font-medium">Philippe Jeans</p>
                <p class="text-xs text-neutral-30 group-hover:text-red-500">philippe@gmail.com</p>
              </div>
            </section>
            <svg
              class="flex-shrink-0 w-[17px] h-[17px] text-neutral-20 transition duration-300 group-hover:text-red-500"
              viewBox="0 0 18 18"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M8.3416 17.9582H4.6416C3.5826 17.9897 2.5542 17.6006 1.78123 16.8761C1.00825 16.1515 0.553579 15.1504 0.516602 14.0916V3.90823C0.553579 2.84941 1.00825 1.84828 1.78123 1.12372C2.5542 0.399152 3.5826 0.0100845 4.6416 0.041567H8.3416C9.39979 0.0101166 10.4273 0.399444 11.1989 1.12423C11.9706 1.84902 12.4234 2.85015 12.4583 3.90823C12.4583 4.0762 12.3915 4.23729 12.2728 4.35607C12.154 4.47484 11.9929 4.54157 11.8249 4.54157C11.657 4.54157 11.4959 4.47484 11.3771 4.35607C11.2583 4.23729 11.1916 4.0762 11.1916 3.90823C11.1549 3.1868 10.8349 2.50901 10.3013 2.02217C9.7676 1.53532 9.06336 1.27876 8.3416 1.30823H4.6416C3.91926 1.27655 3.2138 1.53235 2.67964 2.01965C2.14549 2.50694 1.82618 3.18603 1.7916 3.90823V14.0916C1.82618 14.8138 2.14549 15.4929 2.67964 15.9802C3.2138 16.4674 3.91926 16.7233 4.6416 16.6916H8.3416C9.06336 16.721 9.7676 16.4645 10.3013 15.9776C10.8349 15.4908 11.1549 14.813 11.1916 14.0916C11.1916 13.9236 11.2583 13.7625 11.3771 13.6437C11.4959 13.525 11.657 13.4582 11.8249 13.4582C11.9929 13.4582 12.154 13.525 12.2728 13.6437C12.3915 13.7625 12.4583 13.9236 12.4583 14.0916C12.4234 15.1497 11.9706 16.1508 11.1989 16.8756C10.4273 17.6004 9.39979 17.9897 8.3416 17.9582ZM6.29993 8.9999C6.29993 9.08307 6.31632 9.16543 6.34814 9.24227C6.37997 9.31911 6.42662 9.38892 6.48543 9.44773C6.54424 9.50654 6.61406 9.5532 6.6909 9.58502C6.76774 9.61685 6.8501 9.63323 6.93327 9.63323H15.3249L13.8999 11.0249C13.8405 11.0838 13.7933 11.1539 13.7611 11.2311C13.7288 11.3084 13.7123 11.3912 13.7123 11.4749C13.7123 11.5586 13.7288 11.6414 13.7611 11.7187C13.7933 11.7959 13.8405 11.866 13.8999 11.9249C13.9589 11.984 14.0291 12.0306 14.1064 12.0621C14.1837 12.0936 14.2665 12.1093 14.3499 12.1082C14.4321 12.1091 14.5136 12.0933 14.5895 12.0618C14.6654 12.0303 14.7342 11.9837 14.7916 11.9249L17.2916 9.4249C17.3511 9.36601 17.3983 9.29592 17.4305 9.21868C17.4627 9.14144 17.4793 9.05859 17.4793 8.9749C17.4793 8.89121 17.4627 8.80836 17.4305 8.73112C17.3983 8.65388 17.3511 8.58379 17.2916 8.5249L14.7916 6.0249C14.7334 5.96569 14.664 5.91866 14.5875 5.88655C14.5109 5.85445 14.4288 5.83792 14.3458 5.83792C14.2628 5.83792 14.1806 5.85445 14.104 5.88655C14.0275 5.91866 13.9581 5.96569 13.8999 6.0249C13.8405 6.08379 13.7933 6.15388 13.7611 6.23112C13.7288 6.30836 13.7123 6.39121 13.7123 6.4749C13.7123 6.55859 13.7288 6.64144 13.7611 6.71868C13.7933 6.79592 13.8405 6.86601 13.8999 6.9249L15.2916 8.31657H6.93327C6.84572 8.31629 6.75906 8.33418 6.67877 8.36908C6.59848 8.40399 6.5263 8.45517 6.46678 8.51938C6.40727 8.58359 6.36172 8.65945 6.333 8.74215C6.30428 8.82486 6.29302 8.91262 6.29993 8.9999Z"
              />
            </svg>
          </div>
        </div>
      </div>
    </SheetContent>
  </Sheet>
</template>

<script setup lang="ts">
import { Sheet, SheetClose, SheetContent, SheetTrigger } from '@/shared/components/ui/sheet'

import { useAuthStore } from '@/features/auth/stores/useAuthStore'

import { AppWindow, Send, WalletIcon, type LucideProps } from 'lucide-vue-next'
import { storeToRefs } from 'pinia'
import { computed, ref, watch, type ComputedRef, type FunctionalComponent } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import CountrySelect from '../countrySelect.vue'
import MenuDropdownSideBar from '../MenuDropdownSideBar.vue'
import { useCountryStore } from '@/features/countries/stores/useCountryStore'
import { useLoaderStore } from '@/shared/stores/useLoaderStore'
import { logout } from '@/features/auth/services/auth-service'
import { AppRoute } from '@/core/constants/app-route'
import { DashboardRouteApi } from '@/features/dashboard/services/dashboard-constants'
import { UserRouteApi } from '@/features/usersManagement/services/user-constants'

const mini_app_icons = new URL('/src/assets/mini_app_icons.png', import.meta.url).href
const appicons = new URL('/src/assets/appicons.png', import.meta.url).href
const route = useRoute()

const router = useRouter()

const { isSuperAdmin, userPolicies } = storeToRefs(useAuthStore())

const { currentCountry } = storeToRefs(useCountryStore())

const { startLoading, stopLoading, stopLoadingSkeleton } = useLoaderStore()

const { user } = storeToRefs(useAuthStore())

const { fullName, logout: storeLogout } = useAuthStore()

const filteredRouteMainLinesByRoleAuth = computed(() => {
  if (isSuperAdmin.value) {
    return routeMainLines.value
  }
  return routeMainLines.value.filter((routeLine) =>
    userPolicies.value?.some((policy) => policy.object === routeLine.v1_object),
  )
})

async function handleLogout() {
  startLoading()
  // storeLogout()
  await logout()

  router.push({ name: AppRoute.LOGIN.name })

  stopLoading()
}

const defaultImage = computed(() => {
  if (user.value) {
    return new URL(
      `/src/assets/images/avatar/${user.value!.avatar.split('.')[0]}.png`,
      import.meta.url,
    ).href
  }
  return ''
})

const indicatorPosition = ref(0)

const isOpen = ref(false)

watch(
  () => route.name,
  (n, o) => {
    // console.log("change");

    const index = routeMainLines.value.findIndex((item) => item.name === n)
    indicatorPosition.value = index * 40
  },
)

const routeMainLines: ComputedRef<
  (
    | {
        title: string
        name: string
        v1_object: string
        iconLucid: undefined
        icons: string[]
        has_children: boolean
        sub_routes: never[]
        show: boolean
      }
    | {
        title: string
        name: string
        v1_object: string
        iconLucid: FunctionalComponent<LucideProps, {}, any, {}>
        icons: string[]
        show: boolean
        has_children: boolean
        sub_routes: {
          title: string
          name: string
          v1_object: string
          icons: (string | undefined)[]
          show: boolean
        }[]
      }
  )[]
> = computed(() => [
  {
    title: 'Tableau de bord',
    name: AppRoute.DASHBOARD.name,
    v1_object: DashboardRouteApi.default,
    iconLucid: undefined,
    icons: [
      'M19.86 7.68H4.14C3.50613 7.68 2.89823 7.4282 2.45001 6.97999C2.0018 6.53177 1.75 5.92387 1.75 5.29V4.14C1.75 3.50613 2.0018 2.89823 2.45001 2.45001C2.89823 2.0018 3.50613 1.75 4.14 1.75H19.86C20.4939 1.75 21.1018 2.0018 21.55 2.45001C21.9982 2.89823 22.25 3.50613 22.25 4.14V5.29C22.25 5.92387 21.9982 6.53177 21.55 6.97999C21.1018 7.4282 20.4939 7.68 19.86 7.68ZM4.14 3.25C3.90396 3.25 3.67758 3.34377 3.51067 3.51067C3.34377 3.67758 3.25 3.90396 3.25 4.14V5.29C3.25 5.52604 3.34377 5.75242 3.51067 5.91932C3.67758 6.08623 3.90396 6.18 4.14 6.18H19.86C19.9769 6.18 20.0926 6.15698 20.2006 6.11225C20.3086 6.06753 20.4067 6.00197 20.4893 5.91932C20.572 5.83668 20.6375 5.73857 20.6823 5.63059C20.727 5.52261 20.75 5.40688 20.75 5.29V4.14C20.75 4.02312 20.727 3.90739 20.6823 3.79941C20.6375 3.69143 20.572 3.59332 20.4893 3.51067C20.4067 3.42803 20.3086 3.36247 20.2006 3.31775C20.0926 3.27302 19.9769 3.25 19.86 3.25H4.14ZM6.34 22.25H4.14C3.50613 22.25 2.89823 21.9982 2.45001 21.55C2.0018 21.1018 1.75 20.4939 1.75 19.86V11.6C1.75 10.9661 2.0018 10.3582 2.45001 9.91002C2.89823 9.4618 3.50613 9.21 4.14 9.21H6.34C6.97213 9.21265 7.57747 9.46562 8.02352 9.91354C8.46958 10.3615 8.72001 10.9679 8.72 11.6V19.86C8.72001 20.4921 8.46958 21.0985 8.02352 21.5465C7.57747 21.9944 6.97213 22.2474 6.34 22.25ZM4.14 10.71C3.90396 10.71 3.67758 10.8038 3.51067 10.9707C3.34377 11.1376 3.25 11.364 3.25 11.6V19.86C3.25 19.9769 3.27302 20.0926 3.31775 20.2006C3.36247 20.3086 3.42803 20.4067 3.51067 20.4893C3.59332 20.572 3.69143 20.6375 3.79941 20.6823C3.90739 20.727 4.02312 20.75 4.14 20.75H6.34C6.57431 20.7474 6.79812 20.6524 6.96287 20.4858C7.12762 20.3192 7.22001 20.0943 7.22 19.86V11.6C7.22001 11.3657 7.12762 11.1408 6.96287 10.9742C6.79812 10.8076 6.57431 10.7126 6.34 10.71H4.14ZM19.83 22.25H12.66C12.019 22.2474 11.405 21.9916 10.9517 21.5383C10.4984 21.085 10.2426 20.471 10.24 19.83V11.64C10.24 10.9973 10.4946 10.3807 10.9482 9.92526C11.4017 9.46983 12.0173 9.21265 12.66 9.21H19.83C20.4727 9.21265 21.0883 9.46983 21.5418 9.92526C21.9954 10.3807 22.25 10.9973 22.25 11.64V19.83C22.2474 20.471 21.9916 21.085 21.5383 21.5383C21.085 21.9916 20.471 22.2474 19.83 22.25ZM12.66 10.71C12.4151 10.7126 12.1811 10.8118 12.0088 10.9859C11.8366 11.16 11.74 11.3951 11.74 11.64V19.83C11.74 20.074 11.8369 20.308 12.0095 20.4805C12.182 20.6531 12.416 20.75 12.66 20.75H19.83C20.074 20.75 20.308 20.6531 20.4805 20.4805C20.6531 20.308 20.75 20.074 20.75 19.83V11.64C20.75 11.3951 20.6534 11.16 20.4812 10.9859C20.3089 10.8118 20.0749 10.7126 19.83 10.71H12.66Z',
    ],
    has_children: false,
    sub_routes: [],
    show: true,
  },
  {
    title: 'Gestion des utilisateurs',
    v1_object: UserRouteApi.search,
    name: AppRoute.USERS_MANAGEMENT.name,
    iconLucid: undefined,
    icons: [
      'M4.49166 0.930813C5.15598 0.486925 5.93702 0.25 6.736 0.25C7.2665 0.25 7.7918 0.35449 8.28192 0.557504C8.77204 0.760518 9.21738 1.05808 9.5925 1.4332C9.96762 1.80832 10.2652 2.25366 10.4682 2.74378C10.6712 3.2339 10.7757 3.7592 10.7757 4.2897C10.7757 5.08868 10.5388 5.86972 10.0949 6.53404C9.651 7.19837 9.02008 7.71615 8.28192 8.0219C7.54376 8.32766 6.73151 8.40766 5.94789 8.25179C5.16426 8.09591 4.44446 7.71117 3.87949 7.14621C3.31453 6.58124 2.92979 5.86144 2.77391 5.07781C2.61804 4.29419 2.69804 3.48194 3.0038 2.74378C3.30955 2.00562 3.82733 1.3747 4.49166 0.930813ZM5.1245 6.66795C5.60068 6.98949 6.16143 7.16278 6.736 7.16597C7.50889 7.16599 8.25038 6.86006 8.79841 6.31506C9.34645 5.77005 9.65647 5.03027 9.66074 4.25739C9.66073 3.68281 9.49055 3.12111 9.17166 2.64315C8.85276 2.1652 8.39946 1.79239 7.86892 1.57178C7.33839 1.35117 6.7544 1.29264 6.19063 1.40356C5.62687 1.51449 5.10859 1.7899 4.70118 2.19506C4.29377 2.60022 4.01549 3.11697 3.90144 3.68011C3.78739 4.24325 3.84269 4.82756 4.06036 5.3593C4.27803 5.89105 4.64831 6.34642 5.1245 6.66795ZM0.450195 13.3467C0.450195 10.8744 3.21335 8.94344 6.73598 8.94344C10.2586 8.94344 13.0541 10.8744 13.0541 13.3467C13.0541 15.819 10.2586 17.75 6.73598 17.75C3.21335 17.75 0.450195 15.819 0.450195 13.3467ZM1.66211 13.3467C1.66211 15.0757 3.9809 16.5381 6.73598 16.5381C9.48298 16.5381 11.8018 15.0757 11.8018 13.3467C11.8018 11.6177 9.49105 10.1554 6.73598 10.1554C3.9809 10.1554 1.66211 11.6177 1.66211 13.3467ZM12.7553 8.49928C13.6296 8.48 14.4604 8.1142 15.0649 7.48237C15.6695 6.85054 15.9983 6.00443 15.979 5.13017C15.9597 4.25591 15.5939 3.42512 14.9621 2.82056C14.3303 2.216 13.4842 1.8872 12.6099 1.90648C12.4492 1.90648 12.2951 1.97032 12.1814 2.08396C12.0678 2.1976 12.0039 2.35173 12.0039 2.51244C12.0039 2.67315 12.0678 2.82728 12.1814 2.94091C12.2951 3.05455 12.4492 3.11839 12.6099 3.11839C12.8836 3.11203 13.1559 3.15964 13.4113 3.25852C13.6666 3.35739 13.9 3.50559 14.098 3.69465C14.2961 3.88371 14.455 4.10993 14.5656 4.3604C14.6763 4.61086 14.7365 4.88067 14.7429 5.15441C14.7492 5.42814 14.7016 5.70046 14.6027 5.95579C14.5039 6.21113 14.3557 6.4445 14.1666 6.64256C13.9775 6.84062 13.7513 6.99951 13.5009 7.11015C13.2504 7.22078 12.9806 7.281 12.7068 7.28737C12.5939 7.29569 12.4805 7.29569 12.3675 7.28737C12.2085 7.26862 12.0484 7.3119 11.9205 7.40822C11.7925 7.50453 11.7067 7.64645 11.6808 7.80445C11.6694 7.88353 11.6737 7.96408 11.6936 8.04148C11.7134 8.11887 11.7484 8.19157 11.7964 8.2554C11.8445 8.31922 11.9047 8.37292 11.9736 8.41339C12.0425 8.45385 12.1187 8.4803 12.1978 8.4912C12.3511 8.50379 12.5051 8.50379 12.6584 8.4912L12.7553 8.49928ZM17.5623 12.7571C17.5623 14.3568 16.0433 15.7061 13.8619 16.0535H13.7649C13.6211 16.0534 13.482 16.0022 13.3724 15.9089C13.2629 15.8157 13.1901 15.6865 13.1671 15.5445C13.1436 15.3862 13.1828 15.2251 13.2764 15.0953C13.3699 14.9655 13.5104 14.8774 13.668 14.8497C15.2273 14.6073 16.3504 13.7266 16.3504 12.7571C16.3504 11.5856 14.7345 10.5999 12.8197 10.5999C12.6589 10.5999 12.5048 10.536 12.3912 10.4224C12.2775 10.3088 12.2137 10.1546 12.2137 9.99394C12.2137 9.83323 12.2775 9.6791 12.3912 9.56546C12.5048 9.45182 12.6589 9.38798 12.8197 9.38798C15.4778 9.38798 17.5623 10.8665 17.5623 12.7571Z',
    ],
    has_children: false,
    sub_routes: [],
    show: true,
  },
  // {
  //   title: 'Utilisateurs sans OTP',
  //   v1_object: UserRouteApi.search,
  //   name: AppRoute.USERS_MANAGEMENT_WITHOUT_OTP.name,
  //   iconLucid: undefined,
  //   icons: [
  //     'M4.49166 0.930813C5.15598 0.486925 5.93702 0.25 6.736 0.25C7.2665 0.25 7.7918 0.35449 8.28192 0.557504C8.77204 0.760518 9.21738 1.05808 9.5925 1.4332C9.96762 1.80832 10.2652 2.25366 10.4682 2.74378C10.6712 3.2339 10.7757 3.7592 10.7757 4.2897C10.7757 5.08868 10.5388 5.86972 10.0949 6.53404C9.651 7.19837 9.02008 7.71615 8.28192 8.0219C7.54376 8.32766 6.73151 8.40766 5.94789 8.25179C5.16426 8.09591 4.44446 7.71117 3.87949 7.14621C3.31453 6.58124 2.92979 5.86144 2.77391 5.07781C2.61804 4.29419 2.69804 3.48194 3.0038 2.74378C3.30955 2.00562 3.82733 1.3747 4.49166 0.930813ZM5.1245 6.66795C5.60068 6.98949 6.16143 7.16278 6.736 7.16597C7.50889 7.16599 8.25038 6.86006 8.79841 6.31506C9.34645 5.77005 9.65647 5.03027 9.66074 4.25739C9.66073 3.68281 9.49055 3.12111 9.17166 2.64315C8.85276 2.1652 8.39946 1.79239 7.86892 1.57178C7.33839 1.35117 6.7544 1.29264 6.19063 1.40356C5.62687 1.51449 5.10859 1.7899 4.70118 2.19506C4.29377 2.60022 4.01549 3.11697 3.90144 3.68011C3.78739 4.24325 3.84269 4.82756 4.06036 5.3593C4.27803 5.89105 4.64831 6.34642 5.1245 6.66795ZM0.450195 13.3467C0.450195 10.8744 3.21335 8.94344 6.73598 8.94344C10.2586 8.94344 13.0541 10.8744 13.0541 13.3467C13.0541 15.819 10.2586 17.75 6.73598 17.75C3.21335 17.75 0.450195 15.819 0.450195 13.3467ZM1.66211 13.3467C1.66211 15.0757 3.9809 16.5381 6.73598 16.5381C9.48298 16.5381 11.8018 15.0757 11.8018 13.3467C11.8018 11.6177 9.49105 10.1554 6.73598 10.1554C3.9809 10.1554 1.66211 11.6177 1.66211 13.3467ZM12.7553 8.49928C13.6296 8.48 14.4604 8.1142 15.0649 7.48237C15.6695 6.85054 15.9983 6.00443 15.979 5.13017C15.9597 4.25591 15.5939 3.42512 14.9621 2.82056C14.3303 2.216 13.4842 1.8872 12.6099 1.90648C12.4492 1.90648 12.2951 1.97032 12.1814 2.08396C12.0678 2.1976 12.0039 2.35173 12.0039 2.51244C12.0039 2.67315 12.0678 2.82728 12.1814 2.94091C12.2951 3.05455 12.4492 3.11839 12.6099 3.11839C12.8836 3.11203 13.1559 3.15964 13.4113 3.25852C13.6666 3.35739 13.9 3.50559 14.098 3.69465C14.2961 3.88371 14.455 4.10993 14.5656 4.3604C14.6763 4.61086 14.7365 4.88067 14.7429 5.15441C14.7492 5.42814 14.7016 5.70046 14.6027 5.95579C14.5039 6.21113 14.3557 6.4445 14.1666 6.64256C13.9775 6.84062 13.7513 6.99951 13.5009 7.11015C13.2504 7.22078 12.9806 7.281 12.7068 7.28737C12.5939 7.29569 12.4805 7.29569 12.3675 7.28737C12.2085 7.26862 12.0484 7.3119 11.9205 7.40822C11.7925 7.50453 11.7067 7.64645 11.6808 7.80445C11.6694 7.88353 11.6737 7.96408 11.6936 8.04148C11.7134 8.11887 11.7484 8.19157 11.7964 8.2554C11.8445 8.31922 11.9047 8.37292 11.9736 8.41339C12.0425 8.45385 12.1187 8.4803 12.1978 8.4912C12.3511 8.50379 12.5051 8.50379 12.6584 8.4912L12.7553 8.49928ZM17.5623 12.7571C17.5623 14.3568 16.0433 15.7061 13.8619 16.0535H13.7649C13.6211 16.0534 13.482 16.0022 13.3724 15.9089C13.2629 15.8157 13.1901 15.6865 13.1671 15.5445C13.1436 15.3862 13.1828 15.2251 13.2764 15.0953C13.3699 14.9655 13.5104 14.8774 13.668 14.8497C15.2273 14.6073 16.3504 13.7266 16.3504 12.7571C16.3504 11.5856 14.7345 10.5999 12.8197 10.5999C12.6589 10.5999 12.5048 10.536 12.3912 10.4224C12.2775 10.3088 12.2137 10.1546 12.2137 9.99394C12.2137 9.83323 12.2775 9.6791 12.3912 9.56546C12.5048 9.45182 12.6589 9.38798 12.8197 9.38798C15.4778 9.38798 17.5623 10.8665 17.5623 12.7571Z',
  //   ],
  //   has_children: false,
  //   sub_routes: [],
  //   show: true,
  // },

  // {
  //   title: 'Transactions',
  //   name: AppRoute.RECENT_TRANSACTIONS.name,
  //   v1_object: TransactionRouteApi.default,
  //   iconLucid: Send,
  //   icons: [
  //     'M3.89681 16.1033C4.25922 16.4657 4.8468 16.4657 5.20921 16.1033L14.519 6.79349V13.8331C14.519 14.3457 14.9345 14.7612 15.447 14.7612C15.9595 14.7612 16.375 14.3457 16.375 13.8331V4.55308C16.375 4.04056 15.9595 3.62508 15.447 3.62508H6.16693C5.65441 3.62508 5.23892 4.04056 5.23892 4.55308C5.23892 5.06561 5.65441 5.48109 6.16693 5.48109H13.2066L3.89681 14.7909C3.5344 15.1533 3.5344 15.7409 3.89681 16.1033Z',
  //   ],
  //   show: true,
  //   has_children: true,
  //   sub_routes: [
  //     {
  //       title: 'Transactions récentes',
  //       name: AppRoute.RECENT_TRANSACTIONS.name,
  //       v1_object: TransactionRouteApi.default,

  //       icons: [
  //         'M17.0020048,13 C17.5542895,13 18.0020048,13.4477153 18.0020048,14 C18.0020048,14.5128358 17.6159646,14.9355072 17.1186259,14.9932723 L17.0020048,15 L5.41700475,15 L8.70911154,18.2928932 C9.0695955,18.6533772 9.09732503,19.2206082 8.79230014,19.6128994 L8.70911154,19.7071068 C8.34862757,20.0675907 7.78139652,20.0953203 7.38910531,19.7902954 L7.29489797,19.7071068 L2.29489797,14.7071068 C1.69232289,14.1045317 2.07433707,13.0928192 2.88837381,13.0059833 L3.00200475,13 L17.0020048,13 Z M16.6128994,4.20970461 L16.7071068,4.29289322 L21.7071068,9.29289322 C22.3096819,9.8954683 21.9276677,10.9071808 21.1136309,10.9940167 L21,11 L7,11 C6.44771525,11 6,10.5522847 6,10 C6,9.48716416 6.38604019,9.06449284 6.88337887,9.00672773 L7,9 L18.585,9 L15.2928932,5.70710678 C14.9324093,5.34662282 14.9046797,4.77939176 15.2097046,4.38710056 L15.2928932,4.29289322 C15.6533772,3.93240926 16.2206082,3.90467972 16.6128994,4.20970461 Z',
  //       ],
  //       show: true,
  //     },
  //     {
  //       title: 'Transactions airtimes',
  //       name: AppRoute.AIRTIMES_TRANSACTIONS.name,
  //       v1_object: TransactionRouteApi.default,
  //       icons: [
  //         'M6.36343 6.36195C7.24343 5.43495 7.55443 5.17495 7.92943 5.05395C8.18895 4.98595 8.46112 4.98217 8.72243 5.04295C9.06643 5.14295 9.15743 5.21895 10.2854 6.34295C11.2764 7.32995 11.3754 7.43695 11.4704 7.62995C11.6521 7.96873 11.6805 8.36894 11.5484 8.72995C11.4484 9.00495 11.3064 9.18695 10.7054 9.78995L10.3134 10.183C10.2105 10.2876 10.1863 10.4464 10.2534 10.577C11.1244 12.0628 12.36 13.3019 13.8434 14.177C14.0142 14.2684 14.2245 14.2389 14.3634 14.104L14.7404 13.733C14.9734 13.4941 15.2202 13.2691 15.4794 13.059C15.8866 12.809 16.3939 12.7867 16.8214 13C17.0304 13.1 17.0994 13.162 18.1214 14.182C19.1754 15.233 19.2054 15.266 19.3214 15.507C19.5397 15.9059 19.5374 16.3891 19.3154 16.786C19.2024 17.01 19.1334 17.091 18.5404 17.697C18.1824 18.063 17.8454 18.397 17.7914 18.446C17.3022 18.851 16.6746 19.0497 16.0414 19C14.883 18.8944 13.7617 18.5363 12.7564 17.951C10.5296 16.7711 8.63383 15.0521 7.24243 12.951C6.93937 12.5112 6.66994 12.0492 6.43643 11.569C5.81001 10.4953 5.48653 9.27189 5.50043 8.02895C5.54825 7.37871 5.86008 6.77637 6.36343 6.36195Z',
  //       ],
  //       show: currentCountry.value?.iso_code === 'BF',
  //     },
  //     {
  //       title: 'Transactions a rembourser',
  //       name: AppRoute.RECENT_REFUND_TRANSACTIONS.name,
  //       v1_object: TransactionRouteApi.default,
  //       icons: [
  //         'M11.5 5C10.6716 5 10 5.67157 10 6.5V8H6.5C5.67157 8 5 8.67157 5 9.5V17.5C5 18.3284 5.67157 19 6.5 19H12.5C13.3284 19 14 18.3284 14 17.5V16H17.5C18.3284 16 19 15.3284 19 14.5V6.5C19 5.67157 18.3284 5 17.5 5H11.5ZM13 16H11.5C10.6716 16 10 15.3284 10 14.5V9H6.5C6.22386 9 6 9.22386 6 9.5V17.5C6 17.7761 6.22386 18 6.5 18H12.5C12.7761 18 13 17.7761 13 17.5V16ZM11 6.5C11 6.22386 11.2239 6 11.5 6H17.5C17.7761 6 18 6.22386 18 6.5V14.5C18 14.7761 17.7761 15 17.5 15H11.5C11.2239 15 11 14.7761 11 14.5V6.5Z',
  //         'M12 8.5C12 8.22386 12.2239 8 12.5 8H16.5C16.7761 8 17 8.22386 17 8.5C17 8.77614 16.7761 9 16.5 9H12.5C12.2239 9 12 8.77614 12 8.5Z',

  //         'M12 10.5C12 10.2239 12.2239 10 12.5 10H14.5C14.7761 10 15 10.2239 15 10.5C15 10.7761 14.7761 11 14.5 11H12.5C12.2239 11 12 10.7761 12 10.5Z',
  //       ],
  //       show: true,
  //     },
  //     {
  //       title: 'Transactions en attente',
  //       name: AppRoute.RECENT_IN_PENDING_WITHDRAWAL_TRANSACTIONS.name,
  //       v1_object: TransactionRouteApi.default,
  //       icons: [
  //         'M3.89681 16.1033C4.25922 16.4657 4.8468 16.4657 5.20921 16.1033L14.519 6.79349V13.8331C14.519 14.3457 14.9345 14.7612 15.447 14.7612C15.9595 14.7612 16.375 14.3457 16.375 13.8331V4.55308C16.375 4.04056 15.9595 3.62508 15.447 3.62508H6.16693C5.65441 3.62508 5.23892 4.04056 5.23892 4.55308C5.23892 5.06561 5.65441 5.48109 6.16693 5.48109H13.2066L3.89681 14.7909C3.5344 15.1533 3.5344 15.7409 3.89681 16.1033Z',
  //       ],
  //       show: true,
  //     },
  //     {
  //       title: 'Transactions en cours',
  //       name: AppRoute.RECENT_IN_PROGESS_WITHDRAWAL_TRANSACTIONS.name,
  //       v1_object: TransactionRouteApi.default,
  //       icons: [
  //         'M3.89681 16.1033C4.25922 16.4657 4.8468 16.4657 5.20921 16.1033L14.519 6.79349V13.8331C14.519 14.3457 14.9345 14.7612 15.447 14.7612C15.9595 14.7612 16.375 14.3457 16.375 13.8331V4.55308C16.375 4.04056 15.9595 3.62508 15.447 3.62508H6.16693C5.65441 3.62508 5.23892 4.04056 5.23892 4.55308C5.23892 5.06561 5.65441 5.48109 6.16693 5.48109H13.2066L3.89681 14.7909C3.5344 15.1533 3.5344 15.7409 3.89681 16.1033Z',
  //       ],
  //       show: true,
  //     },
  //     // {
  //     //   title: 'Rapports quotidiens',
  //     //   name: AppRoute.DAILY_TRANSACTIONS_REPORT.name,
  //     //   v1_object: TransactionRouteApi.default,
  //     //   icons: [
  //     //     'M19 3H18V1H16V3H8V1H6V3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3ZM19 19H5V9H19V19ZM5 7V5H19V7H5ZM7 11H9V13H7V11ZM11 11H13V13H11V11ZM15 11H17V13H15V11Z',
  //     //   ],
  //     //   show: true,
  //     // },
  //   ],
  // },

  // {
  //   title: 'Notifications',
  //   name: AppRoute.NOTIFICATIONS.name,
  //   v1_object: NotificationsRouteApi.default,
  //   iconLucid: undefined,
  //   icons: [
  //     'M17.0874 2.55512C16.8744 2.41281 16.624 2.33685 16.3679 2.33685C16.0244 2.33685 15.6949 2.4733 15.452 2.7162C15.2091 2.95909 15.0727 3.28852 15.0727 3.63203C15.0727 3.88819 15.1486 4.1386 15.291 4.35159C15.4333 4.56458 15.6356 4.73059 15.8722 4.82862C16.1089 4.92665 16.3693 4.9523 16.6205 4.90232C16.8718 4.85235 17.1026 4.72899 17.2837 4.54786C17.4648 4.36672 17.5882 4.13595 17.6382 3.88471C17.6881 3.63346 17.6625 3.37305 17.5645 3.13638C17.4664 2.89972 17.3004 2.69744 17.0874 2.55512ZM14.9287 1.47822C15.3547 1.19359 15.8555 1.04167 16.3679 1.04167C17.0549 1.04167 17.7137 1.31458 18.1995 1.80037C18.6853 2.28615 18.9582 2.94502 18.9582 3.63203C18.9582 4.14435 18.8063 4.64517 18.5217 5.07116C18.237 5.49714 17.8325 5.82915 17.3592 6.02521C16.8858 6.22127 16.365 6.27257 15.8625 6.17262C15.36 6.07267 14.8985 5.82596 14.5362 5.46369C14.1739 5.10142 13.9272 4.63986 13.8273 4.13738C13.7273 3.6349 13.7786 3.11407 13.9747 2.64074C14.1707 2.16741 14.5028 1.76285 14.9287 1.47822ZM6.00636 18.9585H13.7774C15.0907 18.9473 16.347 18.4206 17.2757 17.4919C18.2043 16.5632 18.731 15.3069 18.7423 13.9937V8.81295C18.7423 8.6412 18.6741 8.47648 18.5526 8.35504C18.4312 8.23359 18.2665 8.16536 18.0947 8.16536C17.923 8.16536 17.7582 8.23359 17.6368 8.35504C17.5154 8.47648 17.4471 8.6412 17.4471 8.81295V13.9937C17.4359 14.9635 17.0457 15.8903 16.3599 16.5761C15.6741 17.2619 14.7472 17.6521 13.7774 17.6634H6.00636C5.03658 17.6521 4.10969 17.2619 3.42391 16.5761C2.73812 15.8903 2.3479 14.9635 2.33668 13.9937V6.22259C2.3479 5.25281 2.73812 4.32592 3.42391 3.64013C4.10969 2.95435 5.03658 2.56412 6.00636 2.55291H11.5238C11.6956 2.55291 11.8603 2.48468 11.9817 2.36324C12.1032 2.24179 12.1714 2.07707 12.1714 1.90532C12.1714 1.73357 12.1032 1.56885 11.9817 1.44741C11.8603 1.32596 11.6956 1.25773 11.5238 1.25773H6.00636C4.69309 1.269 3.4368 1.79571 2.50814 2.72437C1.57948 3.65302 1.05278 4.90932 1.0415 6.22259V13.9937C1.05278 15.3069 1.57948 16.5632 2.50814 17.4919C3.4368 18.4206 4.69309 18.9473 6.00636 18.9585ZM9.89193 11.403H5.84233C5.67058 11.403 5.50586 11.3348 5.38442 11.2133C5.26297 11.0919 5.19474 10.9272 5.19474 10.7554C5.19474 10.5837 5.26297 10.419 5.38442 10.2975C5.50586 10.1761 5.67058 10.1078 5.84233 10.1078H9.89193C10.0637 10.1078 10.2284 10.1761 10.3498 10.2975C10.4713 10.419 10.5395 10.5837 10.5395 10.7554C10.5395 10.9272 10.4713 11.0919 10.3498 11.2133C10.2284 11.3348 10.0637 11.403 9.89193 11.403ZM5.84233 14.8568H13.3457C13.5175 14.8568 13.6822 14.7886 13.8037 14.6671C13.9251 14.5457 13.9933 14.3809 13.9933 14.2092C13.9933 14.0374 13.9251 13.8727 13.8037 13.7513C13.6822 13.6298 13.5175 13.5616 13.3457 13.5616H5.84233C5.67058 13.5616 5.50586 13.6298 5.38442 13.7513C5.26297 13.8727 5.19474 14.0374 5.19474 14.2092C5.19474 14.3809 5.26297 14.5457 5.38442 14.6671C5.50586 14.7886 5.67058 14.8568 5.84233 14.8568Z',
  //   ],
  //   has_children: false,
  //   sub_routes: [],
  //   show: true,
  // },
  // {
  //   title: 'Switch des agrégrateurs',
  //   name: AppRoute.AGGREGATOR_SWITCH.name,
  //   v1_object: ProviderServiceAvailibilityRouteApi.default,
  //   iconLucid: undefined,
  //   icons: [
  //     'M16.6669 10.45V12.5917C16.6804 13.4325 16.3614 14.2447 15.7794 14.8517C15.1974 15.4587 14.3993 15.8115 13.5586 15.8333H5.33359L6.50026 17.1667C6.61339 17.2859 6.67645 17.444 6.67645 17.6083C6.67645 17.7727 6.61339 17.9308 6.50026 18.05C6.44708 18.1041 6.38345 18.1467 6.31325 18.1754C6.24304 18.204 6.16774 18.2181 6.09193 18.2167C6.00836 18.2164 5.92579 18.1985 5.84967 18.164C5.77354 18.1295 5.70558 18.0793 5.65026 18.0167L3.44193 15.5167C3.34274 15.4005 3.28824 15.2528 3.28824 15.1C3.28824 14.9472 3.34274 14.7995 3.44193 14.6833L5.65026 12.4333C5.70457 12.3779 5.7694 12.3339 5.84095 12.3038C5.91249 12.2737 5.98932 12.2582 6.06693 12.2582C6.14453 12.2582 6.22136 12.2737 6.29291 12.3038C6.36445 12.3339 6.42928 12.3779 6.48359 12.4333C6.59672 12.5526 6.65979 12.7106 6.65979 12.875C6.65979 13.0394 6.59672 13.1974 6.48359 13.3167L5.20026 14.5917H13.5336C14.0538 14.5807 14.5484 14.3641 14.9092 13.9893C15.27 13.6144 15.4675 13.1119 15.4586 12.5917V10.45C15.4586 10.2909 15.5218 10.1383 15.6343 10.0257C15.7469 9.91321 15.8995 9.85 16.0586 9.85C16.2177 9.85 16.3703 9.91321 16.4829 10.0257C16.5954 10.1383 16.6586 10.2909 16.6586 10.45H16.6669ZM14.1669 1.95833C14.0561 1.84841 13.9063 1.78674 13.7503 1.78674C13.5942 1.78674 13.4444 1.84841 13.3336 1.95833C13.2185 2.07657 13.1542 2.23503 13.1542 2.4C13.1542 2.56497 13.2185 2.72343 13.3336 2.84167L14.5503 4.1H6.38359C5.53778 4.11752 4.73332 4.46926 4.14615 5.0783C3.55897 5.68734 3.23686 6.50411 3.25026 7.35V9.36667C3.24023 9.45196 3.24837 9.53842 3.27415 9.62035C3.29993 9.70227 3.34276 9.77781 3.39983 9.84199C3.45691 9.90617 3.52692 9.95754 3.60528 9.99272C3.68363 10.0279 3.76854 10.0461 3.85443 10.0461C3.94031 10.0461 4.02523 10.0279 4.10358 9.99272C4.18193 9.95754 4.25195 9.90617 4.30902 9.84199C4.36609 9.77781 4.40893 9.70227 4.43471 9.62035C4.46049 9.53842 4.46863 9.45196 4.45859 9.36667V7.35C4.45307 7.09212 4.49854 6.8357 4.5924 6.59545C4.68626 6.3552 4.82665 6.13585 5.00552 5.95001C5.18439 5.76418 5.39821 5.6155 5.6347 5.51254C5.87119 5.40957 6.1257 5.35433 6.38359 5.35H14.7169L13.4919 6.6C13.3769 6.71824 13.3125 6.8767 13.3125 7.04167C13.3125 7.20664 13.3769 7.3651 13.4919 7.48333C13.5475 7.54231 13.6147 7.58906 13.6893 7.62063C13.7639 7.65219 13.8443 7.66787 13.9253 7.66667C14.001 7.66759 14.0762 7.65332 14.1463 7.62469C14.2164 7.59606 14.2801 7.55366 14.3336 7.5L16.5419 5.25C16.5988 5.19161 16.6436 5.12251 16.6737 5.04669C16.7037 4.97088 16.7184 4.88987 16.7169 4.80833C16.7203 4.64111 16.6574 4.47934 16.5419 4.35833L14.1669 1.95833Z',
  //   ],
  //   has_children: false,
  //   sub_routes: [],
  //   show: true,
  // },
  // {
  //   title: 'Verification des utilisateurs',
  //   name: AppRoute.USER_VERIFICATION.name,
  //   v1_object: UserVerificationRouteApi.default,
  //   iconLucid: undefined,
  //   icons: [
  //     'M4.49166 0.930813C5.15598 0.486925 5.93702 0.25 6.736 0.25C7.2665 0.25 7.7918 0.35449 8.28192 0.557504C8.77204 0.760518 9.21738 1.05808 9.5925 1.4332C9.96762 1.80832 10.2652 2.25366 10.4682 2.74378C10.6712 3.2339 10.7757 3.7592 10.7757 4.2897C10.7757 5.08868 10.5388 5.86972 10.0949 6.53404C9.651 7.19837 9.02008 7.71615 8.28192 8.0219C7.54376 8.32766 6.73151 8.40766 5.94789 8.25179C5.16426 8.09591 4.44446 7.71117 3.87949 7.14621C3.31453 6.58124 2.92979 5.86144 2.77391 5.07781C2.61804 4.29419 2.69804 3.48194 3.0038 2.74378C3.30955 2.00562 3.82733 1.3747 4.49166 0.930813ZM5.1245 6.66795C5.60068 6.98949 6.16143 7.16278 6.736 7.16597C7.50889 7.16599 8.25038 6.86006 8.79841 6.31506C9.34645 5.77005 9.65647 5.03027 9.66074 4.25739C9.66073 3.68281 9.49055 3.12111 9.17166 2.64315C8.85276 2.1652 8.39946 1.79239 7.86892 1.57178C7.33839 1.35117 6.7544 1.29264 6.19063 1.40356C5.62687 1.51449 5.10859 1.7899 4.70118 2.19506C4.29377 2.60022 4.01549 3.11697 3.90144 3.68011C3.78739 4.24325 3.84269 4.82756 4.06036 5.3593C4.27803 5.89105 4.64831 6.34642 5.1245 6.66795ZM0.450195 13.3467C0.450195 10.8744 3.21335 8.94344 6.73598 8.94344C10.2586 8.94344 13.0541 10.8744 13.0541 13.3467C13.0541 15.819 10.2586 17.75 6.73598 17.75C3.21335 17.75 0.450195 15.819 0.450195 13.3467ZM1.66211 13.3467C1.66211 15.0757 3.9809 16.5381 6.73598 16.5381C9.48298 16.5381 11.8018 15.0757 11.8018 13.3467C11.8018 11.6177 9.49105 10.1554 6.73598 10.1554C3.9809 10.1554 1.66211 11.6177 1.66211 13.3467ZM12.7553 8.49928C13.6296 8.48 14.4604 8.1142 15.0649 7.48237C15.6695 6.85054 15.9983 6.00443 15.979 5.13017C15.9597 4.25591 15.5939 3.42512 14.9621 2.82056C14.3303 2.216 13.4842 1.8872 12.6099 1.90648C12.4492 1.90648 12.2951 1.97032 12.1814 2.08396C12.0678 2.1976 12.0039 2.35173 12.0039 2.51244C12.0039 2.67315 12.0678 2.82728 12.1814 2.94091C12.2951 3.05455 12.4492 3.11839 12.6099 3.11839C12.8836 3.11203 13.1559 3.15964 13.4113 3.25852C13.6666 3.35739 13.9 3.50559 14.098 3.69465C14.2961 3.88371 14.455 4.10993 14.5656 4.3604C14.6763 4.61086 14.7365 4.88067 14.7429 5.15441C14.7492 5.42814 14.7016 5.70046 14.6027 5.95579C14.5039 6.21113 14.3557 6.4445 14.1666 6.64256C13.9775 6.84062 13.7513 6.99951 13.5009 7.11015C13.2504 7.22078 12.9806 7.281 12.7068 7.28737C12.5939 7.29569 12.4805 7.29569 12.3675 7.28737C12.2085 7.26862 12.0484 7.3119 11.9205 7.40822C11.7925 7.50453 11.7067 7.64645 11.6808 7.80445C11.6694 7.88353 11.6737 7.96408 11.6936 8.04148C11.7134 8.11887 11.7484 8.19157 11.7964 8.2554C11.8445 8.31922 11.9047 8.37292 11.9736 8.41339C12.0425 8.45385 12.1187 8.4803 12.1978 8.4912C12.3511 8.50379 12.5051 8.50379 12.6584 8.4912L12.7553 8.49928ZM17.5623 12.7571C17.5623 14.3568 16.0433 15.7061 13.8619 16.0535H13.7649C13.6211 16.0534 13.482 16.0022 13.3724 15.9089C13.2629 15.8157 13.1901 15.6865 13.1671 15.5445C13.1436 15.3862 13.1828 15.2251 13.2764 15.0953C13.3699 14.9655 13.5104 14.8774 13.668 14.8497C15.2273 14.6073 16.3504 13.7266 16.3504 12.7571C16.3504 11.5856 14.7345 10.5999 12.8197 10.5999C12.6589 10.5999 12.5048 10.536 12.3912 10.4224C12.2775 10.3088 12.2137 10.1546 12.2137 9.99394C12.2137 9.83323 12.2775 9.6791 12.3912 9.56546C12.5048 9.45182 12.6589 9.38798 12.8197 9.38798C15.4778 9.38798 17.5623 10.8665 17.5623 12.7571Z',
  //   ],
  //   has_children: false,
  //   sub_routes: [],
  //   show: isAfrique.value,
  // },
  // {
  //   title: 'Cartes cadeaux',
  //   name: AppRoute.GIFT_CARD_MANAGEMENT.name,
  //   v1_object: GiftCardRouteApi.default,
  //   iconLucid: undefined,
  //   icons: [
  //     'M15.493 2.11658L12.1573 1.35075C11.1601 1.12498 10.1167 1.22654 9.18177 1.64037C8.24682 2.05421 7.47009 2.75828 6.96673 3.64824L4.23528 4.4396C3.64187 4.60903 3.08775 4.89395 2.60469 5.27801C2.12164 5.66206 1.71916 6.13771 1.42033 6.67765C1.1215 7.2176 0.932207 7.81123 0.863302 8.42449C0.794397 9.03776 0.847238 9.65859 1.01879 10.2514L2.49089 15.3569C2.77401 16.3353 3.36641 17.1957 4.1794 17.8093C4.99239 18.4229 5.98224 18.7566 7.00077 18.7606C7.44001 18.7651 7.87788 18.7107 8.30268 18.5989L11.817 17.5863C12.2362 17.4571 12.6346 17.2679 12.9998 17.0247H13.1614C14.2336 17.0228 15.2734 16.6573 16.1111 15.9881C16.9487 15.3189 17.5347 14.3855 17.7734 13.3402L19.0498 7.78372C19.3273 6.56071 19.1088 5.27758 18.4421 4.21536C17.7754 3.15315 16.715 2.39846 15.493 2.11658V2.11658ZM7.9538 17.3736C7.52028 17.5033 7.06524 17.5452 6.61532 17.497C6.16539 17.4487 5.72961 17.3112 5.33345 17.0925C4.93729 16.8739 4.58871 16.5784 4.3081 16.2234C4.0275 15.8684 3.82049 15.461 3.6992 15.0251L2.2271 9.91953C2.10094 9.48792 2.06154 9.03559 2.1112 8.58867C2.16086 8.14175 2.29858 7.7091 2.51642 7.31571C2.73342 6.91645 3.02819 6.56469 3.38331 6.28117C3.73844 5.99766 4.14675 5.78812 4.58415 5.66492L6.43065 5.12884L5.20533 10.4641C4.92535 11.6906 5.14356 12.9781 5.81204 14.0438C6.48052 15.1096 7.54462 15.8664 8.77068 16.1483L10.6853 16.5822L7.9538 17.3736ZM17.816 7.50291L16.5396 13.0594C16.3633 13.8282 15.9298 14.5138 15.3109 15.0028C14.6919 15.4917 13.9246 15.7547 13.1359 15.7483H12.8636C12.6975 15.7458 12.5321 15.7258 12.3701 15.6888L9.02596 14.9229C8.1315 14.7181 7.35491 14.1666 6.86671 13.3897C6.37851 12.6127 6.21862 11.6737 6.42214 10.779L7.69852 5.22244C7.74528 5.04528 7.805 4.87179 7.87722 4.70338C7.90193 4.63385 7.93034 4.56568 7.96231 4.49916V4.49916C8.29503 3.79077 8.86172 3.21867 9.56693 2.87924C10.2721 2.53981 11.0728 2.45378 11.834 2.63565L15.1781 3.40147C16.0698 3.59917 16.8472 4.14107 17.3413 4.90922C17.8353 5.67737 18.0059 6.60958 17.816 7.50291V7.50291Z',
  //   ],
  //   has_children: false,
  //   sub_routes: [],
  //   show: isAfrique.value,
  // },
  // {
  //   title: 'Bénéfices',
  //   name: AppRoute.BENEFIT.name,
  //   v1_object: BenefitRouteApi.profitSummary,
  //   iconLucid: WalletIcon,
  //   icons: [
  //     'M13.1993 2.25C13.8078 2.25545 14.4092 2.38069 14.9693 2.61859C15.5294 2.85648 16.0371 3.20236 16.4635 3.63648C16.8898 4.0706 17.2265 4.58445 17.4543 5.1487C17.6821 5.71295 17.7965 6.31653 17.791 6.925V13.125C17.7965 13.7335 17.6821 14.3371 17.4543 14.9013C17.2265 15.4655 16.8898 15.9794 16.4635 16.4135C16.0371 16.8476 15.5294 17.1935 14.9693 17.4314C14.4092 17.6693 13.8078 17.7946 13.1993 17.8H6.79935C6.19088 17.7946 5.58945 17.6693 5.02939 17.4314C4.46933 17.1935 3.96162 16.8476 3.53524 16.4135C3.10886 15.9794 2.77216 15.4655 2.54438 14.9013C2.3166 14.3371 2.20219 13.7335 2.20768 13.125V6.925C2.20219 6.31653 2.3166 5.71295 2.54438 5.1487C2.77216 4.58445 3.10886 4.0706 3.53524 3.63648C3.96162 3.20236 4.46933 2.85648 5.02939 2.61859C5.58945 2.38069 6.19088 2.25545 6.79935 2.25H13.1993ZM12.166 5.68333H12.7493C11.2277 7.49851 9.06259 8.65426 6.70768 8.90833C6.55076 8.90833 6.40027 8.97067 6.28931 9.08163C6.17835 9.19259 6.11602 9.34308 6.11602 9.5C6.11602 9.65692 6.17835 9.80741 6.28931 9.91837C6.40027 10.0293 6.55076 10.0917 6.70768 10.0917V10.0917C9.27635 9.84882 11.658 8.64311 13.3743 6.71667V6.93333C13.3743 7.08804 13.4358 7.23642 13.5452 7.34581C13.6546 7.45521 13.803 7.51667 13.9577 7.51667C14.1124 7.51667 14.2608 7.45521 14.3702 7.34581C14.4796 7.23642 14.541 7.08804 14.541 6.93333V5.09167C14.541 5.09167 14.541 5.09167 14.541 5.04167V4.925C14.5307 4.89028 14.5168 4.85675 14.4993 4.825C14.4849 4.79153 14.4652 4.76058 14.441 4.73333L14.366 4.64167H14.3077C14.2748 4.58988 14.2246 4.55148 14.166 4.53333C14.1276 4.52472 14.0878 4.52472 14.0493 4.53333H13.991H12.166C12.0201 4.55062 11.8857 4.62082 11.7881 4.73064C11.6905 4.84046 11.6366 4.98226 11.6366 5.12917C11.6366 5.27607 11.6905 5.41787 11.7881 5.52769C11.8857 5.63751 12.0201 5.70772 12.166 5.725M13.9827 15.775C14.06 15.775 14.1365 15.7596 14.2079 15.7298C14.2792 15.7 14.3439 15.6563 14.3981 15.6012C14.4524 15.5462 14.4952 15.4809 14.524 15.4091C14.5528 15.3374 14.5671 15.2606 14.566 15.1833V9.84167C14.566 9.76506 14.5509 9.68921 14.5216 9.61843C14.4923 9.54766 14.4493 9.48335 14.3952 9.42919C14.341 9.37502 14.2767 9.33205 14.2059 9.30274C14.1351 9.27342 14.0593 9.25833 13.9827 9.25833C13.9061 9.25833 13.8302 9.27342 13.7594 9.30274C13.6887 9.33205 13.6244 9.37502 13.5702 9.42919C13.516 9.48335 13.4731 9.54766 13.4438 9.61843C13.4144 9.68921 13.3993 9.76506 13.3993 9.84167V15.1417C13.3982 15.219 13.4125 15.2957 13.4413 15.3675C13.4702 15.4392 13.513 15.5045 13.5672 15.5595C13.6215 15.6146 13.6862 15.6583 13.7575 15.6881C13.8288 15.718 13.9054 15.7333 13.9827 15.7333M10.2827 15.7333C10.36 15.7333 10.4365 15.718 10.5079 15.6881C10.5792 15.6583 10.6439 15.6146 10.6981 15.5595C10.7524 15.5045 10.7952 15.4392 10.824 15.3675C10.8528 15.2957 10.8671 15.219 10.866 15.1417V11.925C10.866 11.7703 10.8046 11.6219 10.6952 11.5125C10.5858 11.4031 10.4374 11.3417 10.2827 11.3417C10.128 11.3417 9.9796 11.4031 9.8702 11.5125C9.76081 11.6219 9.69935 11.7703 9.69935 11.925V15.1417C9.69824 15.219 9.71252 15.2957 9.74134 15.3675C9.77016 15.4392 9.81295 15.5045 9.86723 15.5595C9.92151 15.6146 9.98619 15.6583 10.0575 15.6881C10.1288 15.718 10.2054 15.7333 10.2827 15.7333M6.53268 15.7333C6.60999 15.7333 6.68653 15.718 6.75786 15.6881C6.82918 15.6583 6.89386 15.6146 6.94814 15.5595C7.00241 15.5045 7.04521 15.4392 7.07403 15.3675C7.10285 15.2957 7.11712 15.219 7.11602 15.1417V12.9167C7.12586 12.8348 7.11822 12.7517 7.09361 12.673C7.069 12.5943 7.02797 12.5217 6.97324 12.46C6.91851 12.3983 6.85131 12.3489 6.77609 12.3151C6.70087 12.2812 6.61933 12.2637 6.53685 12.2637C6.45437 12.2637 6.37283 12.2812 6.29761 12.3151C6.22238 12.3489 6.15519 12.3983 6.10046 12.46C6.04573 12.5217 6.0047 12.5943 5.98009 12.673C5.95548 12.7517 5.94784 12.8348 5.95768 12.9167V15.1417C5.95658 15.2183 5.97058 15.2943 5.99888 15.3655C6.02718 15.4367 6.06923 15.5017 6.12263 15.5566C6.17602 15.6115 6.23972 15.6554 6.31007 15.6858C6.38043 15.7161 6.45608 15.7322 6.53268 15.7333M13.1993 1.06667H6.79935C5.26529 1.08639 3.80075 1.70967 2.72296 2.8015C1.64516 3.89333 1.04089 5.36581 1.04102 6.9V13.1C1.04089 14.6342 1.64516 16.1067 2.72296 17.1985C3.80075 18.2903 5.26529 18.9136 6.79935 18.9333H13.1993C14.7334 18.9136 16.1979 18.2903 17.2757 17.1985C18.3535 16.1067 18.9578 14.6342 18.9577 13.1V6.925C18.9578 5.39081 18.3535 3.91833 17.2757 2.8265C16.1979 1.73467 14.7334 1.11139 13.1993 1.09167V1.06667Z',
  //   ],
  //   has_children: true,
  //   sub_routes: [
  //     {
  //       title: 'Bénéfices mois courant',
  //       name: AppRoute.BENEFIT_CURRENT_MONTH.name,
  //       v1_object: BenefitRouteApi.profitSummary,
  //       icons: [
  //         'M13.1993 2.25C13.8078 2.25545 14.4092 2.38069 14.9693 2.61859C15.5294 2.85648 16.0371 3.20236 16.4635 3.63648C16.8898 4.0706 17.2265 4.58445 17.4543 5.1487C17.6821 5.71295 17.7965 6.31653 17.791 6.925V13.125C17.7965 13.7335 17.6821 14.3371 17.4543 14.9013C17.2265 15.4655 16.8898 15.9794 16.4635 16.4135C16.0371 16.8476 15.5294 17.1935 14.9693 17.4314C14.4092 17.6693 13.8078 17.7946 13.1993 17.8H6.79935C6.19088 17.7946 5.58945 17.6693 5.02939 17.4314C4.46933 17.1935 3.96162 16.8476 3.53524 16.4135C3.10886 15.9794 2.77216 15.4655 2.54438 14.9013C2.3166 14.3371 2.20219 13.7335 2.20768 13.125V6.925C2.20219 6.31653 2.3166 5.71295 2.54438 5.1487C2.77216 4.58445 3.10886 4.0706 3.53524 3.63648C3.96162 3.20236 4.46933 2.85648 5.02939 2.61859C5.58945 2.38069 6.19088 2.25545 6.79935 2.25H13.1993ZM12.166 5.68333H12.7493C11.2277 7.49851 9.06259 8.65426 6.70768 8.90833C6.55076 8.90833 6.40027 8.97067 6.28931 9.08163C6.17835 9.19259 6.11602 9.34308 6.11602 9.5C6.11602 9.65692 6.17835 9.80741 6.28931 9.91837C6.40027 10.0293 6.55076 10.0917 6.70768 10.0917V10.0917C9.27635 9.84882 11.658 8.64311 13.3743 6.71667V6.93333C13.3743 7.08804 13.4358 7.23642 13.5452 7.34581C13.6546 7.45521 13.803 7.51667 13.9577 7.51667C14.1124 7.51667 14.2608 7.45521 14.3702 7.34581C14.4796 7.23642 14.541 7.08804 14.541 6.93333V5.09167C14.541 5.09167 14.541 5.09167 14.541 5.04167V4.925C14.5307 4.89028 14.5168 4.85675 14.4993 4.825C14.4849 4.79153 14.4652 4.76058 14.441 4.73333L14.366 4.64167H14.3077C14.2748 4.58988 14.2246 4.55148 14.166 4.53333C14.1276 4.52472 14.0878 4.52472 14.0493 4.53333H13.991H12.166C12.0201 4.55062 11.8857 4.62082 11.7881 4.73064C11.6905 4.84046 11.6366 4.98226 11.6366 5.12917C11.6366 5.27607 11.6905 5.41787 11.7881 5.52769C11.8857 5.63751 12.0201 5.70772 12.166 5.725M13.9827 15.775C14.06 15.775 14.1365 15.7596 14.2079 15.7298C14.2792 15.7 14.3439 15.6563 14.3981 15.6012C14.4524 15.5462 14.4952 15.4809 14.524 15.4091C14.5528 15.3374 14.5671 15.2606 14.566 15.1833V9.84167C14.566 9.76506 14.5509 9.68921 14.5216 9.61843C14.4923 9.54766 14.4493 9.48335 14.3952 9.42919C14.341 9.37502 14.2767 9.33205 14.2059 9.30274C14.1351 9.27342 14.0593 9.25833 13.9827 9.25833C13.9061 9.25833 13.8302 9.27342 13.7594 9.30274C13.6887 9.33205 13.6244 9.37502 13.5702 9.42919C13.516 9.48335 13.4731 9.54766 13.4438 9.61843C13.4144 9.68921 13.3993 9.76506 13.3993 9.84167V15.1417C13.3982 15.219 13.4125 15.2957 13.4413 15.3675C13.4702 15.4392 13.513 15.5045 13.5672 15.5595C13.6215 15.6146 13.6862 15.6583 13.7575 15.6881C13.8288 15.718 13.9054 15.7333 13.9827 15.7333M10.2827 15.7333C10.36 15.7333 10.4365 15.718 10.5079 15.6881C10.5792 15.6583 10.6439 15.6146 10.6981 15.5595C10.7524 15.5045 10.7952 15.4392 10.824 15.3675C10.8528 15.2957 10.8671 15.219 10.866 15.1417V11.925C10.866 11.7703 10.8046 11.6219 10.6952 11.5125C10.5858 11.4031 10.4374 11.3417 10.2827 11.3417C10.128 11.3417 9.9796 11.4031 9.8702 11.5125C9.76081 11.6219 9.69935 11.7703 9.69935 11.925V15.1417C9.69824 15.219 9.71252 15.2957 9.74134 15.3675C9.77016 15.4392 9.81295 15.5045 9.86723 15.5595C9.92151 15.6146 9.98619 15.6583 10.0575 15.6881C10.1288 15.718 10.2054 15.7333 10.2827 15.7333M6.53268 15.7333C6.60999 15.7333 6.68653 15.718 6.75786 15.6881C6.82918 15.6583 6.89386 15.6146 6.94814 15.5595C7.00241 15.5045 7.04521 15.4392 7.07403 15.3675C7.10285 15.2957 7.11712 15.219 7.11602 15.1417V12.9167C7.12586 12.8348 7.11822 12.7517 7.09361 12.673C7.069 12.5943 7.02797 12.5217 6.97324 12.46C6.91851 12.3983 6.85131 12.3489 6.77609 12.3151C6.70087 12.2812 6.61933 12.2637 6.53685 12.2637C6.45437 12.2637 6.37283 12.2812 6.29761 12.3151C6.22238 12.3489 6.15519 12.3983 6.10046 12.46C6.04573 12.5217 6.0047 12.5943 5.98009 12.673C5.95548 12.7517 5.94784 12.8348 5.95768 12.9167V15.1417C5.95658 15.2183 5.97058 15.2943 5.99888 15.3655C6.02718 15.4367 6.06923 15.5017 6.12263 15.5566C6.17602 15.6115 6.23972 15.6554 6.31007 15.6858C6.38043 15.7161 6.45608 15.7322 6.53268 15.7333M13.1993 1.06667H6.79935C5.26529 1.08639 3.80075 1.70967 2.72296 2.8015C1.64516 3.89333 1.04089 5.36581 1.04102 6.9V13.1C1.04089 14.6342 1.64516 16.1067 2.72296 17.1985C3.80075 18.2903 5.26529 18.9136 6.79935 18.9333H13.1993C14.7334 18.9136 16.1979 18.2903 17.2757 17.1985C18.3535 16.1067 18.9578 14.6342 18.9577 13.1V6.925C18.9578 5.39081 18.3535 3.91833 17.2757 2.8265C16.1979 1.73467 14.7334 1.11139 13.1993 1.09167V1.06667Z',
  //       ],

  //       show: true,
  //     },
  //     {
  //       title: 'Bénéfices mois passés',
  //       name: AppRoute.BENEFIT_PAST_MONTHS.name,
  //       v1_object: BenefitRouteApi.profitSummary,
  //       icons: [
  //         'M13.1993 2.25C13.8078 2.25545 14.4092 2.38069 14.9693 2.61859C15.5294 2.85648 16.0371 3.20236 16.4635 3.63648C16.8898 4.0706 17.2265 4.58445 17.4543 5.1487C17.6821 5.71295 17.7965 6.31653 17.791 6.925V13.125C17.7965 13.7335 17.6821 14.3371 17.4543 14.9013C17.2265 15.4655 16.8898 15.9794 16.4635 16.4135C16.0371 16.8476 15.5294 17.1935 14.9693 17.4314C14.4092 17.6693 13.8078 17.7946 13.1993 17.8H6.79935C6.19088 17.7946 5.58945 17.6693 5.02939 17.4314C4.46933 17.1935 3.96162 16.8476 3.53524 16.4135C3.10886 15.9794 2.77216 15.4655 2.54438 14.9013C2.3166 14.3371 2.20219 13.7335 2.20768 13.125V6.925C2.20219 6.31653 2.3166 5.71295 2.54438 5.1487C2.77216 4.58445 3.10886 4.0706 3.53524 3.63648C3.96162 3.20236 4.46933 2.85648 5.02939 2.61859C5.58945 2.38069 6.19088 2.25545 6.79935 2.25H13.1993ZM12.166 5.68333H12.7493C11.2277 7.49851 9.06259 8.65426 6.70768 8.90833C6.55076 8.90833 6.40027 8.97067 6.28931 9.08163C6.17835 9.19259 6.11602 9.34308 6.11602 9.5C6.11602 9.65692 6.17835 9.80741 6.28931 9.91837C6.40027 10.0293 6.55076 10.0917 6.70768 10.0917V10.0917C9.27635 9.84882 11.658 8.64311 13.3743 6.71667V6.93333C13.3743 7.08804 13.4358 7.23642 13.5452 7.34581C13.6546 7.45521 13.803 7.51667 13.9577 7.51667C14.1124 7.51667 14.2608 7.45521 14.3702 7.34581C14.4796 7.23642 14.541 7.08804 14.541 6.93333V5.09167C14.541 5.09167 14.541 5.09167 14.541 5.04167V4.925C14.5307 4.89028 14.5168 4.85675 14.4993 4.825C14.4849 4.79153 14.4652 4.76058 14.441 4.73333L14.366 4.64167H14.3077C14.2748 4.58988 14.2246 4.55148 14.166 4.53333C14.1276 4.52472 14.0878 4.52472 14.0493 4.53333H13.991H12.166C12.0201 4.55062 11.8857 4.62082 11.7881 4.73064C11.6905 4.84046 11.6366 4.98226 11.6366 5.12917C11.6366 5.27607 11.6905 5.41787 11.7881 5.52769C11.8857 5.63751 12.0201 5.70772 12.166 5.725M13.9827 15.775C14.06 15.775 14.1365 15.7596 14.2079 15.7298C14.2792 15.7 14.3439 15.6563 14.3981 15.6012C14.4524 15.5462 14.4952 15.4809 14.524 15.4091C14.5528 15.3374 14.5671 15.2606 14.566 15.1833V9.84167C14.566 9.76506 14.5509 9.68921 14.5216 9.61843C14.4923 9.54766 14.4493 9.48335 14.3952 9.42919C14.341 9.37502 14.2767 9.33205 14.2059 9.30274C14.1351 9.27342 14.0593 9.25833 13.9827 9.25833C13.9061 9.25833 13.8302 9.27342 13.7594 9.30274C13.6887 9.33205 13.6244 9.37502 13.5702 9.42919C13.516 9.48335 13.4731 9.54766 13.4438 9.61843C13.4144 9.68921 13.3993 9.76506 13.3993 9.84167V15.1417C13.3982 15.219 13.4125 15.2957 13.4413 15.3675C13.4702 15.4392 13.513 15.5045 13.5672 15.5595C13.6215 15.6146 13.6862 15.6583 13.7575 15.6881C13.8288 15.718 13.9054 15.7333 13.9827 15.7333M10.2827 15.7333C10.36 15.7333 10.4365 15.718 10.5079 15.6881C10.5792 15.6583 10.6439 15.6146 10.6981 15.5595C10.7524 15.5045 10.7952 15.4392 10.824 15.3675C10.8528 15.2957 10.8671 15.219 10.866 15.1417V11.925C10.866 11.7703 10.8046 11.6219 10.6952 11.5125C10.5858 11.4031 10.4374 11.3417 10.2827 11.3417C10.128 11.3417 9.9796 11.4031 9.8702 11.5125C9.76081 11.6219 9.69935 11.7703 9.69935 11.925V15.1417C9.69824 15.219 9.71252 15.2957 9.74134 15.3675C9.77016 15.4392 9.81295 15.5045 9.86723 15.5595C9.92151 15.6146 9.98619 15.6583 10.0575 15.6881C10.1288 15.718 10.2054 15.7333 10.2827 15.7333M6.53268 15.7333C6.60999 15.7333 6.68653 15.718 6.75786 15.6881C6.82918 15.6583 6.89386 15.6146 6.94814 15.5595C7.00241 15.5045 7.04521 15.4392 7.07403 15.3675C7.10285 15.2957 7.11712 15.219 7.11602 15.1417V12.9167C7.12586 12.8348 7.11822 12.7517 7.09361 12.673C7.069 12.5943 7.02797 12.5217 6.97324 12.46C6.91851 12.3983 6.85131 12.3489 6.77609 12.3151C6.70087 12.2812 6.61933 12.2637 6.53685 12.2637C6.45437 12.2637 6.37283 12.2812 6.29761 12.3151C6.22238 12.3489 6.15519 12.3983 6.10046 12.46C6.04573 12.5217 6.0047 12.5943 5.98009 12.673C5.95548 12.7517 5.94784 12.8348 5.95768 12.9167V15.1417C5.95658 15.2183 5.97058 15.2943 5.99888 15.3655C6.02718 15.4367 6.06923 15.5017 6.12263 15.5566C6.17602 15.6115 6.23972 15.6554 6.31007 15.6858C6.38043 15.7161 6.45608 15.7322 6.53268 15.7333M13.1993 1.06667H6.79935C5.26529 1.08639 3.80075 1.70967 2.72296 2.8015C1.64516 3.89333 1.04089 5.36581 1.04102 6.9V13.1C1.04089 14.6342 1.64516 16.1067 2.72296 17.1985C3.80075 18.2903 5.26529 18.9136 6.79935 18.9333H13.1993C14.7334 18.9136 16.1979 18.2903 17.2757 17.1985C18.3535 16.1067 18.9578 14.6342 18.9577 13.1V6.925C18.9578 5.39081 18.3535 3.91833 17.2757 2.8265C16.1979 1.73467 14.7334 1.11139 13.1993 1.09167V1.06667Z',
  //       ],

  //       show: true,
  //     },
  //   ],
  //   show: true,
  // },
])

const routeCommonAuthLines = [
  {
    title: "Profil d'administration",
    name: AppRoute.PROFIL_ADMIN.name,
    icon: 'M16.2337 3.67516H13.3337C13.3084 3.14063 13.0808 2.63572 12.697 2.26279C12.3132 1.88985 11.802 1.6768 11.267 1.66682H9.29199C8.75338 1.66835 8.23594 1.87677 7.84665 2.24901C7.45736 2.62124 7.22597 3.12882 7.20033 3.66682H3.76699C3.04351 3.66903 2.35042 3.95798 1.83962 4.47034C1.32882 4.9827 1.04199 5.67667 1.04199 6.40016V10.1335C1.0428 10.4699 1.11792 10.8019 1.26198 11.1059C1.40604 11.4098 1.61548 11.6782 1.87533 11.8918V15.9668C1.87533 16.5746 2.11677 17.1575 2.54654 17.5873C2.97631 18.017 3.5592 18.2585 4.16699 18.2585H15.8337C16.4414 18.2585 17.0243 18.017 17.4541 17.5873C17.8839 17.1575 18.1253 16.5746 18.1253 15.9668V11.8918C18.3852 11.6782 18.5946 11.4098 18.7387 11.1059C18.8827 10.8019 18.9578 10.4699 18.9587 10.1335V6.40016C18.9565 5.67812 18.6687 4.98628 18.1581 4.47572C17.6475 3.96516 16.9557 3.67736 16.2337 3.67516ZM9.29199 2.92516H11.267C11.4743 2.92412 11.6745 3.00039 11.8286 3.13907C11.9827 3.27775 12.0796 3.46889 12.1003 3.67516H8.45866C8.47939 3.46889 8.57625 3.27775 8.73035 3.13907C8.88444 3.00039 9.08469 2.92412 9.29199 2.92516ZM2.29199 6.40016C2.29199 6.00896 2.44739 5.63379 2.72401 5.35717C3.00063 5.08056 3.3758 4.92516 3.76699 4.92516H16.267C16.6582 4.92516 17.0334 5.08056 17.31 5.35717C17.5866 5.63379 17.742 6.00896 17.742 6.40016V10.1335C17.7432 10.3251 17.6897 10.5131 17.5879 10.6755C17.486 10.8378 17.34 10.9678 17.167 11.0502L17.0337 11.1085C16.9279 11.1521 16.8147 11.1747 16.7003 11.1752H3.33366C3.21928 11.1747 3.10607 11.1521 3.00033 11.1085L2.86699 11.0502C2.69395 10.9678 2.54795 10.8378 2.44612 10.6755C2.34428 10.5131 2.29082 10.3251 2.29199 10.1335V6.40016ZM16.8753 12.4168V15.9668C16.8753 16.2431 16.7656 16.508 16.5702 16.7034C16.3749 16.8987 16.1099 17.0085 15.8337 17.0085H4.16699C3.89072 17.0085 3.62577 16.8987 3.43042 16.7034C3.23507 16.508 3.12533 16.2431 3.12533 15.9668V12.4168H16.8753ZM8.47533 10.1585C8.47533 9.99273 8.54117 9.83376 8.65838 9.71655C8.77559 9.59934 8.93457 9.53349 9.10033 9.53349H11.4587C11.6244 9.53349 11.7834 9.59934 11.9006 9.71655C12.0178 9.83376 12.0837 9.99273 12.0837 10.1585C12.0837 10.3243 12.0178 10.4832 11.9006 10.6004C11.7834 10.7176 11.6244 10.7835 11.4587 10.7835H9.10033C8.93524 10.7813 8.77752 10.7148 8.66077 10.598C8.54402 10.4813 8.47748 10.3236 8.47533 10.1585Z',
    show: true,
  },
]

const routeParametersLines: {
  title: string
  name: string
  icon: string
  icon2?: string
}[] = [
  {
    title: 'Administration',
    name: AppRoute.ADMINISTRATION.name,
    icon: 'M16.2337 3.67516H13.3337C13.3084 3.14063 13.0808 2.63572 12.697 2.26279C12.3132 1.88985 11.802 1.6768 11.267 1.66682H9.29199C8.75338 1.66835 8.23594 1.87677 7.84665 2.24901C7.45736 2.62124 7.22597 3.12882 7.20033 3.66682H3.76699C3.04351 3.66903 2.35042 3.95798 1.83962 4.47034C1.32882 4.9827 1.04199 5.67667 1.04199 6.40016V10.1335C1.0428 10.4699 1.11792 10.8019 1.26198 11.1059C1.40604 11.4098 1.61548 11.6782 1.87533 11.8918V15.9668C1.87533 16.5746 2.11677 17.1575 2.54654 17.5873C2.97631 18.017 3.5592 18.2585 4.16699 18.2585H15.8337C16.4414 18.2585 17.0243 18.017 17.4541 17.5873C17.8839 17.1575 18.1253 16.5746 18.1253 15.9668V11.8918C18.3852 11.6782 18.5946 11.4098 18.7387 11.1059C18.8827 10.8019 18.9578 10.4699 18.9587 10.1335V6.40016C18.9565 5.67812 18.6687 4.98628 18.1581 4.47572C17.6475 3.96516 16.9557 3.67736 16.2337 3.67516ZM9.29199 2.92516H11.267C11.4743 2.92412 11.6745 3.00039 11.8286 3.13907C11.9827 3.27775 12.0796 3.46889 12.1003 3.67516H8.45866C8.47939 3.46889 8.57625 3.27775 8.73035 3.13907C8.88444 3.00039 9.08469 2.92412 9.29199 2.92516ZM2.29199 6.40016C2.29199 6.00896 2.44739 5.63379 2.72401 5.35717C3.00063 5.08056 3.3758 4.92516 3.76699 4.92516H16.267C16.6582 4.92516 17.0334 5.08056 17.31 5.35717C17.5866 5.63379 17.742 6.00896 17.742 6.40016V10.1335C17.7432 10.3251 17.6897 10.5131 17.5879 10.6755C17.486 10.8378 17.34 10.9678 17.167 11.0502L17.0337 11.1085C16.9279 11.1521 16.8147 11.1747 16.7003 11.1752H3.33366C3.21928 11.1747 3.10607 11.1521 3.00033 11.1085L2.86699 11.0502C2.69395 10.9678 2.54795 10.8378 2.44612 10.6755C2.34428 10.5131 2.29082 10.3251 2.29199 10.1335V6.40016ZM16.8753 12.4168V15.9668C16.8753 16.2431 16.7656 16.508 16.5702 16.7034C16.3749 16.8987 16.1099 17.0085 15.8337 17.0085H4.16699C3.89072 17.0085 3.62577 16.8987 3.43042 16.7034C3.23507 16.508 3.12533 16.2431 3.12533 15.9668V12.4168H16.8753ZM8.47533 10.1585C8.47533 9.99273 8.54117 9.83376 8.65838 9.71655C8.77559 9.59934 8.93457 9.53349 9.10033 9.53349H11.4587C11.6244 9.53349 11.7834 9.59934 11.9006 9.71655C12.0178 9.83376 12.0837 9.99273 12.0837 10.1585C12.0837 10.3243 12.0178 10.4832 11.9006 10.6004C11.7834 10.7176 11.6244 10.7835 11.4587 10.7835H9.10033C8.93524 10.7813 8.77752 10.7148 8.66077 10.598C8.54402 10.4813 8.47748 10.3236 8.47533 10.1585Z',
  },
  // {
  //   title: 'Operateurs',
  //   name: AppRoute.PROVIDERS.name,
  //   icon: 'M16.2337 3.67516H13.3337C13.3084 3.14063 13.0808 2.63572 12.697 2.26279C12.3132 1.88985 11.802 1.6768 11.267 1.66682H9.29199C8.75338 1.66835 8.23594 1.87677 7.84665 2.24901C7.45736 2.62124 7.22597 3.12882 7.20033 3.66682H3.76699C3.04351 3.66903 2.35042 3.95798 1.83962 4.47034C1.32882 4.9827 1.04199 5.67667 1.04199 6.40016V10.1335C1.0428 10.4699 1.11792 10.8019 1.26198 11.1059C1.40604 11.4098 1.61548 11.6782 1.87533 11.8918V15.9668C1.87533 16.5746 2.11677 17.1575 2.54654 17.5873C2.97631 18.017 3.5592 18.2585 4.16699 18.2585H15.8337C16.4414 18.2585 17.0243 18.017 17.4541 17.5873C17.8839 17.1575 18.1253 16.5746 18.1253 15.9668V11.8918C18.3852 11.6782 18.5946 11.4098 18.7387 11.1059C18.8827 10.8019 18.9578 10.4699 18.9587 10.1335V6.40016C18.9565 5.67812 18.6687 4.98628 18.1581 4.47572C17.6475 3.96516 16.9557 3.67736 16.2337 3.67516ZM9.29199 2.92516H11.267C11.4743 2.92412 11.6745 3.00039 11.8286 3.13907C11.9827 3.27775 12.0796 3.46889 12.1003 3.67516H8.45866C8.47939 3.46889 8.57625 3.27775 8.73035 3.13907C8.88444 3.00039 9.08469 2.92412 9.29199 2.92516ZM2.29199 6.40016C2.29199 6.00896 2.44739 5.63379 2.72401 5.35717C3.00063 5.08056 3.3758 4.92516 3.76699 4.92516H16.267C16.6582 4.92516 17.0334 5.08056 17.31 5.35717C17.5866 5.63379 17.742 6.00896 17.742 6.40016V10.1335C17.7432 10.3251 17.6897 10.5131 17.5879 10.6755C17.486 10.8378 17.34 10.9678 17.167 11.0502L17.0337 11.1085C16.9279 11.1521 16.8147 11.1747 16.7003 11.1752H3.33366C3.21928 11.1747 3.10607 11.1521 3.00033 11.1085L2.86699 11.0502C2.69395 10.9678 2.54795 10.8378 2.44612 10.6755C2.34428 10.5131 2.29082 10.3251 2.29199 10.1335V6.40016ZM16.8753 12.4168V15.9668C16.8753 16.2431 16.7656 16.508 16.5702 16.7034C16.3749 16.8987 16.1099 17.0085 15.8337 17.0085H4.16699C3.89072 17.0085 3.62577 16.8987 3.43042 16.7034C3.23507 16.508 3.12533 16.2431 3.12533 15.9668V12.4168H16.8753ZM8.47533 10.1585C8.47533 9.99273 8.54117 9.83376 8.65838 9.71655C8.77559 9.59934 8.93457 9.53349 9.10033 9.53349H11.4587C11.6244 9.53349 11.7834 9.59934 11.9006 9.71655C12.0178 9.83376 12.0837 9.99273 12.0837 10.1585C12.0837 10.3243 12.0178 10.4832 11.9006 10.6004C11.7834 10.7176 11.6244 10.7835 11.4587 10.7835H9.10033C8.93524 10.7813 8.77752 10.7148 8.66077 10.598C8.54402 10.4813 8.47748 10.3236 8.47533 10.1585Z',
  // },
  // {
  //   title: 'Settings',
  //   name: AppRoute.SETTINGS.name,
  //   icon: 'M16.2337 3.67516H13.3337C13.3084 3.14063 13.0808 2.63572 12.697 2.26279C12.3132 1.88985 11.802 1.6768 11.267 1.66682H9.29199C8.75338 1.66835 8.23594 1.87677 7.84665 2.24901C7.45736 2.62124 7.22597 3.12882 7.20033 3.66682H3.76699C3.04351 3.66903 2.35042 3.95798 1.83962 4.47034C1.32882 4.9827 1.04199 5.67667 1.04199 6.40016V10.1335C1.0428 10.4699 1.11792 10.8019 1.26198 11.1059C1.40604 11.4098 1.61548 11.6782 1.87533 11.8918V15.9668C1.87533 16.5746 2.11677 17.1575 2.54654 17.5873C2.97631 18.017 3.5592 18.2585 4.16699 18.2585H15.8337C16.4414 18.2585 17.0243 18.017 17.4541 17.5873C17.8839 17.1575 18.1253 16.5746 18.1253 15.9668V11.8918C18.3852 11.6782 18.5946 11.4098 18.7387 11.1059C18.8827 10.8019 18.9578 10.4699 18.9587 10.1335V6.40016C18.9565 5.67812 18.6687 4.98628 18.1581 4.47572C17.6475 3.96516 16.9557 3.67736 16.2337 3.67516ZM9.29199 2.92516H11.267C11.4743 2.92412 11.6745 3.00039 11.8286 3.13907C11.9827 3.27775 12.0796 3.46889 12.1003 3.67516H8.45866C8.47939 3.46889 8.57625 3.27775 8.73035 3.13907C8.88444 3.00039 9.08469 2.92412 9.29199 2.92516ZM2.29199 6.40016C2.29199 6.00896 2.44739 5.63379 2.72401 5.35717C3.00063 5.08056 3.3758 4.92516 3.76699 4.92516H16.267C16.6582 4.92516 17.0334 5.08056 17.31 5.35717C17.5866 5.63379 17.742 6.00896 17.742 6.40016V10.1335C17.7432 10.3251 17.6897 10.5131 17.5879 10.6755C17.486 10.8378 17.34 10.9678 17.167 11.0502L17.0337 11.1085C16.9279 11.1521 16.8147 11.1747 16.7003 11.1752H3.33366C3.21928 11.1747 3.10607 11.1521 3.00033 11.1085L2.86699 11.0502C2.69395 10.9678 2.54795 10.8378 2.44612 10.6755C2.34428 10.5131 2.29082 10.3251 2.29199 10.1335V6.40016ZM16.8753 12.4168V15.9668C16.8753 16.2431 16.7656 16.508 16.5702 16.7034C16.3749 16.8987 16.1099 17.0085 15.8337 17.0085H4.16699C3.89072 17.0085 3.62577 16.8987 3.43042 16.7034C3.23507 16.508 3.12533 16.2431 3.12533 15.9668V12.4168H16.8753ZM8.47533 10.1585C8.47533 9.99273 8.54117 9.83376 8.65838 9.71655C8.77559 9.59934 8.93457 9.53349 9.10033 9.53349H11.4587C11.6244 9.53349 11.7834 9.59934 11.9006 9.71655C12.0178 9.83376 12.0837 9.99273 12.0837 10.1585C12.0837 10.3243 12.0178 10.4832 11.9006 10.6004C11.7834 10.7176 11.6244 10.7835 11.4587 10.7835H9.10033C8.93524 10.7813 8.77752 10.7148 8.66077 10.598C8.54402 10.4813 8.47748 10.3236 8.47533 10.1585Z',
  // },
  // {
  //   title: 'Aggregateurs',
  //   name: AppRoute.ISSUERS.name,
  //   icon: 'M16.2337 3.67516H13.3337C13.3084 3.14063 13.0808 2.63572 12.697 2.26279C12.3132 1.88985 11.802 1.6768 11.267 1.66682H9.29199C8.75338 1.66835 8.23594 1.87677 7.84665 2.24901C7.45736 2.62124 7.22597 3.12882 7.20033 3.66682H3.76699C3.04351 3.66903 2.35042 3.95798 1.83962 4.47034C1.32882 4.9827 1.04199 5.67667 1.04199 6.40016V10.1335C1.0428 10.4699 1.11792 10.8019 1.26198 11.1059C1.40604 11.4098 1.61548 11.6782 1.87533 11.8918V15.9668C1.87533 16.5746 2.11677 17.1575 2.54654 17.5873C2.97631 18.017 3.5592 18.2585 4.16699 18.2585H15.8337C16.4414 18.2585 17.0243 18.017 17.4541 17.5873C17.8839 17.1575 18.1253 16.5746 18.1253 15.9668V11.8918C18.3852 11.6782 18.5946 11.4098 18.7387 11.1059C18.8827 10.8019 18.9578 10.4699 18.9587 10.1335V6.40016C18.9565 5.67812 18.6687 4.98628 18.1581 4.47572C17.6475 3.96516 16.9557 3.67736 16.2337 3.67516ZM9.29199 2.92516H11.267C11.4743 2.92412 11.6745 3.00039 11.8286 3.13907C11.9827 3.27775 12.0796 3.46889 12.1003 3.67516H8.45866C8.47939 3.46889 8.57625 3.27775 8.73035 3.13907C8.88444 3.00039 9.08469 2.92412 9.29199 2.92516ZM2.29199 6.40016C2.29199 6.00896 2.44739 5.63379 2.72401 5.35717C3.00063 5.08056 3.3758 4.92516 3.76699 4.92516H16.267C16.6582 4.92516 17.0334 5.08056 17.31 5.35717C17.5866 5.63379 17.742 6.00896 17.742 6.40016V10.1335C17.7432 10.3251 17.6897 10.5131 17.5879 10.6755C17.486 10.8378 17.34 10.9678 17.167 11.0502L17.0337 11.1085C16.9279 11.1521 16.8147 11.1747 16.7003 11.1752H3.33366C3.21928 11.1747 3.10607 11.1521 3.00033 11.1085L2.86699 11.0502C2.69395 10.9678 2.54795 10.8378 2.44612 10.6755C2.34428 10.5131 2.29082 10.3251 2.29199 10.1335V6.40016ZM16.8753 12.4168V15.9668C16.8753 16.2431 16.7656 16.508 16.5702 16.7034C16.3749 16.8987 16.1099 17.0085 15.8337 17.0085H4.16699C3.89072 17.0085 3.62577 16.8987 3.43042 16.7034C3.23507 16.508 3.12533 16.2431 3.12533 15.9668V12.4168H16.8753ZM8.47533 10.1585C8.47533 9.99273 8.54117 9.83376 8.65838 9.71655C8.77559 9.59934 8.93457 9.53349 9.10033 9.53349H11.4587C11.6244 9.53349 11.7834 9.59934 11.9006 9.71655C12.0178 9.83376 12.0837 9.99273 12.0837 10.1585C12.0837 10.3243 12.0178 10.4832 11.9006 10.6004C11.7834 10.7176 11.6244 10.7835 11.4587 10.7835H9.10033C8.93524 10.7813 8.77752 10.7148 8.66077 10.598C8.54402 10.4813 8.47748 10.3236 8.47533 10.1585Z',
  // },
  // {
  //   title: 'Taux par aggregateurs',
  //   name: AppRoute.ISSUER_PROVIDER_RATE.name,
  //   icon: 'M16.2337 3.67516H13.3337C13.3084 3.14063 13.0808 2.63572 12.697 2.26279C12.3132 1.88985 11.802 1.6768 11.267 1.66682H9.29199C8.75338 1.66835 8.23594 1.87677 7.84665 2.24901C7.45736 2.62124 7.22597 3.12882 7.20033 3.66682H3.76699C3.04351 3.66903 2.35042 3.95798 1.83962 4.47034C1.32882 4.9827 1.04199 5.67667 1.04199 6.40016V10.1335C1.0428 10.4699 1.11792 10.8019 1.26198 11.1059C1.40604 11.4098 1.61548 11.6782 1.87533 11.8918V15.9668C1.87533 16.5746 2.11677 17.1575 2.54654 17.5873C2.97631 18.017 3.5592 18.2585 4.16699 18.2585H15.8337C16.4414 18.2585 17.0243 18.017 17.4541 17.5873C17.8839 17.1575 18.1253 16.5746 18.1253 15.9668V11.8918C18.3852 11.6782 18.5946 11.4098 18.7387 11.1059C18.8827 10.8019 18.9578 10.4699 18.9587 10.1335V6.40016C18.9565 5.67812 18.6687 4.98628 18.1581 4.47572C17.6475 3.96516 16.9557 3.67736 16.2337 3.67516ZM9.29199 2.92516H11.267C11.4743 2.92412 11.6745 3.00039 11.8286 3.13907C11.9827 3.27775 12.0796 3.46889 12.1003 3.67516H8.45866C8.47939 3.46889 8.57625 3.27775 8.73035 3.13907C8.88444 3.00039 9.08469 2.92412 9.29199 2.92516ZM2.29199 6.40016C2.29199 6.00896 2.44739 5.63379 2.72401 5.35717C3.00063 5.08056 3.3758 4.92516 3.76699 4.92516H16.267C16.6582 4.92516 17.0334 5.08056 17.31 5.35717C17.5866 5.63379 17.742 6.00896 17.742 6.40016V10.1335C17.7432 10.3251 17.6897 10.5131 17.5879 10.6755C17.486 10.8378 17.34 10.9678 17.167 11.0502L17.0337 11.1085C16.9279 11.1521 16.8147 11.1747 16.7003 11.1752H3.33366C3.21928 11.1747 3.10607 11.1521 3.00033 11.1085L2.86699 11.0502C2.69395 10.9678 2.54795 10.8378 2.44612 10.6755C2.34428 10.5131 2.29082 10.3251 2.29199 10.1335V6.40016ZM16.8753 12.4168V15.9668C16.8753 16.2431 16.7656 16.508 16.5702 16.7034C16.3749 16.8987 16.1099 17.0085 15.8337 17.0085H4.16699C3.89072 17.0085 3.62577 16.8987 3.43042 16.7034C3.23507 16.508 3.12533 16.2431 3.12533 15.9668V12.4168H16.8753ZM8.47533 10.1585C8.47533 9.99273 8.54117 9.83376 8.65838 9.71655C8.77559 9.59934 8.93457 9.53349 9.10033 9.53349H11.4587C11.6244 9.53349 11.7834 9.59934 11.9006 9.71655C12.0178 9.83376 12.0837 9.99273 12.0837 10.1585C12.0837 10.3243 12.0178 10.4832 11.9006 10.6004C11.7834 10.7176 11.6244 10.7835 11.4587 10.7835H9.10033C8.93524 10.7813 8.77752 10.7148 8.66077 10.598C8.54402 10.4813 8.47748 10.3236 8.47533 10.1585Z',
  // },
  {
    title: 'Roles Administration',
    name: AppRoute.ADMIN_ROLES_MANAGEMENT.name,
    icon: 'M16.2337 3.67516H13.3337C13.3084 3.14063 13.0808 2.63572 12.697 2.26279C12.3132 1.88985 11.802 1.6768 11.267 1.66682H9.29199C8.75338 1.66835 8.23594 1.87677 7.84665 2.24901C7.45736 2.62124 7.22597 3.12882 7.20033 3.66682H3.76699C3.04351 3.66903 2.35042 3.95798 1.83962 4.47034C1.32882 4.9827 1.04199 5.67667 1.04199 6.40016V10.1335C1.0428 10.4699 1.11792 10.8019 1.26198 11.1059C1.40604 11.4098 1.61548 11.6782 1.87533 11.8918V15.9668C1.87533 16.5746 2.11677 17.1575 2.54654 17.5873C2.97631 18.017 3.5592 18.2585 4.16699 18.2585H15.8337C16.4414 18.2585 17.0243 18.017 17.4541 17.5873C17.8839 17.1575 18.1253 16.5746 18.1253 15.9668V11.8918C18.3852 11.6782 18.5946 11.4098 18.7387 11.1059C18.8827 10.8019 18.9578 10.4699 18.9587 10.1335V6.40016C18.9565 5.67812 18.6687 4.98628 18.1581 4.47572C17.6475 3.96516 16.9557 3.67736 16.2337 3.67516ZM9.29199 2.92516H11.267C11.4743 2.92412 11.6745 3.00039 11.8286 3.13907C11.9827 3.27775 12.0796 3.46889 12.1003 3.67516H8.45866C8.47939 3.46889 8.57625 3.27775 8.73035 3.13907C8.88444 3.00039 9.08469 2.92412 9.29199 2.92516ZM2.29199 6.40016C2.29199 6.00896 2.44739 5.63379 2.72401 5.35717C3.00063 5.08056 3.3758 4.92516 3.76699 4.92516H16.267C16.6582 4.92516 17.0334 5.08056 17.31 5.35717C17.5866 5.63379 17.742 6.00896 17.742 6.40016V10.1335C17.7432 10.3251 17.6897 10.5131 17.5879 10.6755C17.486 10.8378 17.34 10.9678 17.167 11.0502L17.0337 11.1085C16.9279 11.1521 16.8147 11.1747 16.7003 11.1752H3.33366C3.21928 11.1747 3.10607 11.1521 3.00033 11.1085L2.86699 11.0502C2.69395 10.9678 2.54795 10.8378 2.44612 10.6755C2.34428 10.5131 2.29082 10.3251 2.29199 10.1335V6.40016ZM16.8753 12.4168V15.9668C16.8753 16.2431 16.7656 16.508 16.5702 16.7034C16.3749 16.8987 16.1099 17.0085 15.8337 17.0085H4.16699C3.89072 17.0085 3.62577 16.8987 3.43042 16.7034C3.23507 16.508 3.12533 16.2431 3.12533 15.9668V12.4168H16.8753ZM8.47533 10.1585C8.47533 9.99273 8.54117 9.83376 8.65838 9.71655C8.77559 9.59934 8.93457 9.53349 9.10033 9.53349H11.4587C11.6244 9.53349 11.7834 9.59934 11.9006 9.71655C12.0178 9.83376 12.0837 9.99273 12.0837 10.1585C12.0837 10.3243 12.0178 10.4832 11.9006 10.6004C11.7834 10.7176 11.6244 10.7835 11.4587 10.7835H9.10033C8.93524 10.7813 8.77752 10.7148 8.66077 10.598C8.54402 10.4813 8.47748 10.3236 8.47533 10.1585Z',
  },

  // {
  //     title: "Alertes d'administration", name: AppRoute.ADMIN_ALERTS.name
  //     , icon: "M16.2337 3.67516H13.3337C13.3084 3.14063 13.0808 2.63572 12.697 2.26279C12.3132 1.88985 11.802 1.6768 11.267 1.66682H9.29199C8.75338 1.66835 8.23594 1.87677 7.84665 2.24901C7.45736 2.62124 7.22597 3.12882 7.20033 3.66682H3.76699C3.04351 3.66903 2.35042 3.95798 1.83962 4.47034C1.32882 4.9827 1.04199 5.67667 1.04199 6.40016V10.1335C1.0428 10.4699 1.11792 10.8019 1.26198 11.1059C1.40604 11.4098 1.61548 11.6782 1.87533 11.8918V15.9668C1.87533 16.5746 2.11677 17.1575 2.54654 17.5873C2.97631 18.017 3.5592 18.2585 4.16699 18.2585H15.8337C16.4414 18.2585 17.0243 18.017 17.4541 17.5873C17.8839 17.1575 18.1253 16.5746 18.1253 15.9668V11.8918C18.3852 11.6782 18.5946 11.4098 18.7387 11.1059C18.8827 10.8019 18.9578 10.4699 18.9587 10.1335V6.40016C18.9565 5.67812 18.6687 4.98628 18.1581 4.47572C17.6475 3.96516 16.9557 3.67736 16.2337 3.67516ZM9.29199 2.92516H11.267C11.4743 2.92412 11.6745 3.00039 11.8286 3.13907C11.9827 3.27775 12.0796 3.46889 12.1003 3.67516H8.45866C8.47939 3.46889 8.57625 3.27775 8.73035 3.13907C8.88444 3.00039 9.08469 2.92412 9.29199 2.92516ZM2.29199 6.40016C2.29199 6.00896 2.44739 5.63379 2.72401 5.35717C3.00063 5.08056 3.3758 4.92516 3.76699 4.92516H16.267C16.6582 4.92516 17.0334 5.08056 17.31 5.35717C17.5866 5.63379 17.742 6.00896 17.742 6.40016V10.1335C17.7432 10.3251 17.6897 10.5131 17.5879 10.6755C17.486 10.8378 17.34 10.9678 17.167 11.0502L17.0337 11.1085C16.9279 11.1521 16.8147 11.1747 16.7003 11.1752H3.33366C3.21928 11.1747 3.10607 11.1521 3.00033 11.1085L2.86699 11.0502C2.69395 10.9678 2.54795 10.8378 2.44612 10.6755C2.34428 10.5131 2.29082 10.3251 2.29199 10.1335V6.40016ZM16.8753 12.4168V15.9668C16.8753 16.2431 16.7656 16.508 16.5702 16.7034C16.3749 16.8987 16.1099 17.0085 15.8337 17.0085H4.16699C3.89072 17.0085 3.62577 16.8987 3.43042 16.7034C3.23507 16.508 3.12533 16.2431 3.12533 15.9668V12.4168H16.8753ZM8.47533 10.1585C8.47533 9.99273 8.54117 9.83376 8.65838 9.71655C8.77559 9.59934 8.93457 9.53349 9.10033 9.53349H11.4587C11.6244 9.53349 11.7834 9.59934 11.9006 9.71655C12.0178 9.83376 12.0837 9.99273 12.0837 10.1585C12.0837 10.3243 12.0178 10.4832 11.9006 10.6004C11.7834 10.7176 11.6244 10.7835 11.4587 10.7835H9.10033C8.93524 10.7813 8.77752 10.7148 8.66077 10.598C8.54402 10.4813 8.47748 10.3236 8.47533 10.1585Z"
  // },
]

const routeDevelopersLines: {
  title: string
  name: string
  icon: string
  icon2?: string
}[] = [
  {
    title: 'Pays',
    name: AppRoute.COUNTRIES.name,
    icon: 'M16.2337 3.67516H13.3337C13.3084 3.14063 13.0808 2.63572 12.697 2.26279C12.3132 1.88985 11.802 1.6768 11.267 1.66682H9.29199C8.75338 1.66835 8.23594 1.87677 7.84665 2.24901C7.45736 2.62124 7.22597 3.12882 7.20033 3.66682H3.76699C3.04351 3.66903 2.35042 3.95798 1.83962 4.47034C1.32882 4.9827 1.04199 5.67667 1.04199 6.40016V10.1335C1.0428 10.4699 1.11792 10.8019 1.26198 11.1059C1.40604 11.4098 1.61548 11.6782 1.87533 11.8918V15.9668C1.87533 16.5746 2.11677 17.1575 2.54654 17.5873C2.97631 18.017 3.5592 18.2585 4.16699 18.2585H15.8337C16.4414 18.2585 17.0243 18.017 17.4541 17.5873C17.8839 17.1575 18.1253 16.5746 18.1253 15.9668V11.8918C18.3852 11.6782 18.5946 11.4098 18.7387 11.1059C18.8827 10.8019 18.9578 10.4699 18.9587 10.1335V6.40016C18.9565 5.67812 18.6687 4.98628 18.1581 4.47572C17.6475 3.96516 16.9557 3.67736 16.2337 3.67516ZM9.29199 2.92516H11.267C11.4743 2.92412 11.6745 3.00039 11.8286 3.13907C11.9827 3.27775 12.0796 3.46889 12.1003 3.67516H8.45866C8.47939 3.46889 8.57625 3.27775 8.73035 3.13907C8.88444 3.00039 9.08469 2.92412 9.29199 2.92516ZM2.29199 6.40016C2.29199 6.00896 2.44739 5.63379 2.72401 5.35717C3.00063 5.08056 3.3758 4.92516 3.76699 4.92516H16.267C16.6582 4.92516 17.0334 5.08056 17.31 5.35717C17.5866 5.63379 17.742 6.00896 17.742 6.40016V10.1335C17.7432 10.3251 17.6897 10.5131 17.5879 10.6755C17.486 10.8378 17.34 10.9678 17.167 11.0502L17.0337 11.1085C16.9279 11.1521 16.8147 11.1747 16.7003 11.1752H3.33366C3.21928 11.1747 3.10607 11.1521 3.00033 11.1085L2.86699 11.0502C2.69395 10.9678 2.54795 10.8378 2.44612 10.6755C2.34428 10.5131 2.29082 10.3251 2.29199 10.1335V6.40016ZM16.8753 12.4168V15.9668C16.8753 16.2431 16.7656 16.508 16.5702 16.7034C16.3749 16.8987 16.1099 17.0085 15.8337 17.0085H4.16699C3.89072 17.0085 3.62577 16.8987 3.43042 16.7034C3.23507 16.508 3.12533 16.2431 3.12533 15.9668V12.4168H16.8753ZM8.47533 10.1585C8.47533 9.99273 8.54117 9.83376 8.65838 9.71655C8.77559 9.59934 8.93457 9.53349 9.10033 9.53349H11.4587C11.6244 9.53349 11.7834 9.59934 11.9006 9.71655C12.0178 9.83376 12.0837 9.99273 12.0837 10.1585C12.0837 10.3243 12.0178 10.4832 11.9006 10.6004C11.7834 10.7176 11.6244 10.7835 11.4587 10.7835H9.10033C8.93524 10.7813 8.77752 10.7148 8.66077 10.598C8.54402 10.4813 8.47748 10.3236 8.47533 10.1585Z',
  },

  // {
  //     title: "Operateurs", name: AppRoute.PROVIDERS.name
  //     , icon: "M16.2337 3.67516H13.3337C13.3084 3.14063 13.0808 2.63572 12.697 2.26279C12.3132 1.88985 11.802 1.6768 11.267 1.66682H9.29199C8.75338 1.66835 8.23594 1.87677 7.84665 2.24901C7.45736 2.62124 7.22597 3.12882 7.20033 3.66682H3.76699C3.04351 3.66903 2.35042 3.95798 1.83962 4.47034C1.32882 4.9827 1.04199 5.67667 1.04199 6.40016V10.1335C1.0428 10.4699 1.11792 10.8019 1.26198 11.1059C1.40604 11.4098 1.61548 11.6782 1.87533 11.8918V15.9668C1.87533 16.5746 2.11677 17.1575 2.54654 17.5873C2.97631 18.017 3.5592 18.2585 4.16699 18.2585H15.8337C16.4414 18.2585 17.0243 18.017 17.4541 17.5873C17.8839 17.1575 18.1253 16.5746 18.1253 15.9668V11.8918C18.3852 11.6782 18.5946 11.4098 18.7387 11.1059C18.8827 10.8019 18.9578 10.4699 18.9587 10.1335V6.40016C18.9565 5.67812 18.6687 4.98628 18.1581 4.47572C17.6475 3.96516 16.9557 3.67736 16.2337 3.67516ZM9.29199 2.92516H11.267C11.4743 2.92412 11.6745 3.00039 11.8286 3.13907C11.9827 3.27775 12.0796 3.46889 12.1003 3.67516H8.45866C8.47939 3.46889 8.57625 3.27775 8.73035 3.13907C8.88444 3.00039 9.08469 2.92412 9.29199 2.92516ZM2.29199 6.40016C2.29199 6.00896 2.44739 5.63379 2.72401 5.35717C3.00063 5.08056 3.3758 4.92516 3.76699 4.92516H16.267C16.6582 4.92516 17.0334 5.08056 17.31 5.35717C17.5866 5.63379 17.742 6.00896 17.742 6.40016V10.1335C17.7432 10.3251 17.6897 10.5131 17.5879 10.6755C17.486 10.8378 17.34 10.9678 17.167 11.0502L17.0337 11.1085C16.9279 11.1521 16.8147 11.1747 16.7003 11.1752H3.33366C3.21928 11.1747 3.10607 11.1521 3.00033 11.1085L2.86699 11.0502C2.69395 10.9678 2.54795 10.8378 2.44612 10.6755C2.34428 10.5131 2.29082 10.3251 2.29199 10.1335V6.40016ZM16.8753 12.4168V15.9668C16.8753 16.2431 16.7656 16.508 16.5702 16.7034C16.3749 16.8987 16.1099 17.0085 15.8337 17.0085H4.16699C3.89072 17.0085 3.62577 16.8987 3.43042 16.7034C3.23507 16.508 3.12533 16.2431 3.12533 15.9668V12.4168H16.8753ZM8.47533 10.1585C8.47533 9.99273 8.54117 9.83376 8.65838 9.71655C8.77559 9.59934 8.93457 9.53349 9.10033 9.53349H11.4587C11.6244 9.53349 11.7834 9.59934 11.9006 9.71655C12.0178 9.83376 12.0837 9.99273 12.0837 10.1585C12.0837 10.3243 12.0178 10.4832 11.9006 10.6004C11.7834 10.7176 11.6244 10.7835 11.4587 10.7835H9.10033C8.93524 10.7813 8.77752 10.7148 8.66077 10.598C8.54402 10.4813 8.47748 10.3236 8.47533 10.1585Z"
  // },
  // {
  //     title: "journaux des opérations", name: AppRoute.OPERATION_LOGS.name
  //     , icon: "M16.2337 3.67516H13.3337C13.3084 3.14063 13.0808 2.63572 12.697 2.26279C12.3132 1.88985 11.802 1.6768 11.267 1.66682H9.29199C8.75338 1.66835 8.23594 1.87677 7.84665 2.24901C7.45736 2.62124 7.22597 3.12882 7.20033 3.66682H3.76699C3.04351 3.66903 2.35042 3.95798 1.83962 4.47034C1.32882 4.9827 1.04199 5.67667 1.04199 6.40016V10.1335C1.0428 10.4699 1.11792 10.8019 1.26198 11.1059C1.40604 11.4098 1.61548 11.6782 1.87533 11.8918V15.9668C1.87533 16.5746 2.11677 17.1575 2.54654 17.5873C2.97631 18.017 3.5592 18.2585 4.16699 18.2585H15.8337C16.4414 18.2585 17.0243 18.017 17.4541 17.5873C17.8839 17.1575 18.1253 16.5746 18.1253 15.9668V11.8918C18.3852 11.6782 18.5946 11.4098 18.7387 11.1059C18.8827 10.8019 18.9578 10.4699 18.9587 10.1335V6.40016C18.9565 5.67812 18.6687 4.98628 18.1581 4.47572C17.6475 3.96516 16.9557 3.67736 16.2337 3.67516ZM9.29199 2.92516H11.267C11.4743 2.92412 11.6745 3.00039 11.8286 3.13907C11.9827 3.27775 12.0796 3.46889 12.1003 3.67516H8.45866C8.47939 3.46889 8.57625 3.27775 8.73035 3.13907C8.88444 3.00039 9.08469 2.92412 9.29199 2.92516ZM2.29199 6.40016C2.29199 6.00896 2.44739 5.63379 2.72401 5.35717C3.00063 5.08056 3.3758 4.92516 3.76699 4.92516H16.267C16.6582 4.92516 17.0334 5.08056 17.31 5.35717C17.5866 5.63379 17.742 6.00896 17.742 6.40016V10.1335C17.7432 10.3251 17.6897 10.5131 17.5879 10.6755C17.486 10.8378 17.34 10.9678 17.167 11.0502L17.0337 11.1085C16.9279 11.1521 16.8147 11.1747 16.7003 11.1752H3.33366C3.21928 11.1747 3.10607 11.1521 3.00033 11.1085L2.86699 11.0502C2.69395 10.9678 2.54795 10.8378 2.44612 10.6755C2.34428 10.5131 2.29082 10.3251 2.29199 10.1335V6.40016ZM16.8753 12.4168V15.9668C16.8753 16.2431 16.7656 16.508 16.5702 16.7034C16.3749 16.8987 16.1099 17.0085 15.8337 17.0085H4.16699C3.89072 17.0085 3.62577 16.8987 3.43042 16.7034C3.23507 16.508 3.12533 16.2431 3.12533 15.9668V12.4168H16.8753ZM8.47533 10.1585C8.47533 9.99273 8.54117 9.83376 8.65838 9.71655C8.77559 9.59934 8.93457 9.53349 9.10033 9.53349H11.4587C11.6244 9.53349 11.7834 9.59934 11.9006 9.71655C12.0178 9.83376 12.0837 9.99273 12.0837 10.1585C12.0837 10.3243 12.0178 10.4832 11.9006 10.6004C11.7834 10.7176 11.6244 10.7835 11.4587 10.7835H9.10033C8.93524 10.7813 8.77752 10.7148 8.66077 10.598C8.54402 10.4813 8.47748 10.3236 8.47533 10.1585Z"
  // },
]
</script>

<style scoped></style>
