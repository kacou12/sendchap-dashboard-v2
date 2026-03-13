<template>
  <main class="h-screen flex flex-col overflow-y-auto">
    <!-- Menu principal -->
    <section class="px-5 pb-4 pt-2 h-[70%] overflow-y-scroll">
      <p
        class="text-xs font-medium text-neutral-30 mb-2.5 transition-all duration-300 ease-in-out"
        :class="isSidebarExpanded ? 'opacity-100 delay-500' : 'opacity-0'"
      >
        PRINCIPAL
      </p>
      <ul class="space-y-2 text-sm">
        <li
          class="items-center flex transition-all duration-300 ease-in-out"
          v-for="routeLine in filteredRouteMainLinesByRoleAuth.filter((route) => route.show)"
        >
          <!-- <div v-if="$route.name?.toString().includes(routeLine.name)"
                        class="h-5 absolute -left-1  w-2 rounded-xl bg-primary-50"></div> -->

          <div class="w-full" v-if="routeLine.has_children">
            <MenuDropdownSideBar :title="routeLine.title" :icon="routeLine.iconLucid">
              <div class="ml-2">
                <li
                  class="items-center flex transition-all duration-300 ease-in-out my-1"
                  v-for="routeRequestLine in routeLine.sub_routes.filter((route) => route.show)"
                >
                  <router-link
                    :to="{ name: routeRequestLine.name }"
                    class="p-2 w-full rounded-lg relative overflow-hidden transition-all duration-500 cursor-pointer isolate"
                    :class="[
                      $route.name === routeLine.name
                        ? 'bg-primary-80 text-neutral-10'
                        : 'text-neutral-20',
                      isSidebarExpanded &&
                        'flex items-center hover:text-primary-50 hover:ml-1 group',
                    ]"
                  >
                    <!-- <path v-if="routeRequestLine.icon2" :d="routeRequestLine.icon2" /> -->

                    <svg
                      :class="[
                        $route.name === routeRequestLine.name ? 'text-primary' : 'text-neutral-20',
                      ]"
                      class="w-5 h-5 transition duration-300 group-hover:text-primary-50 flex-shrink-0"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path v-for="icon in routeRequestLine.icons" :key="icon" :d="icon" />
                    </svg>
                    <span
                      aria-hidden="true"
                      class="bg-primary-80 border border-primary-70 rounded-lg absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 z-[-1]"
                    ></span>
                    <span v-if="isSidebarExpanded">
                      {{ routeLine.title }}
                    </span>
                  </router-link>
                </li>
              </div>
            </MenuDropdownSideBar>
          </div>

          <router-link
            v-else
            :to="{ name: routeLine.name }"
            class="flex items-center p-2 w-full rounded-lg hover:ml-1 relative overflow-hidden hover:text-primary-50 transition-all duration-500 group cursor-pointer isolate"
            :class="[
              $route.name === routeLine.name ? 'bg-primary-80 text-neutral-10' : 'text-neutral-20',
              isSidebarExpanded && 'flex items-center hover:text-primary-50 hover:ml-1 group',
            ]"
          >
            <svg
              :class="[$route.name === routeLine.name ? 'text-primary' : 'text-neutral-20']"
              class="w-5 h-5 transition duration-300 group-hover:text-primary-50 flex-shrink-0"
              viewBox="0 0 24 24"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path v-for="icon in routeLine.icons" :key="icon" :d="icon" />
            </svg>
            <span
              aria-hidden="true"
              class="bg-primary-80 border border-primary-70 rounded-lg absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 z-[-1]"
            ></span>
            <span
              class="ml-3 text-sm transition-all duration-300 ease-in-out overflow-hidden whitespace-nowrap"
              :class="isSidebarExpanded ? 'max-w-xs opacity-100 delay-500' : 'max-w-0 opacity-0'"
              v-if="isSidebarExpanded"
            >
              {{ routeLine.title }}
            </span>
          </router-link>
        </li>

        <!-- common route auth -->
        <li
          class="items-center flex transition-all duration-300 ease-in-out"
          v-for="routeLine in routeCommonAuthLines.filter((route) => route.show)"
        >
          <div
            v-if="$route.name === routeLine.name"
            class="h-5 absolute -left-1 w-2 rounded-xl bg-primary-50"
          ></div>
          <router-link
            :to="{ name: routeLine.name }"
            class="flex items-center p-2 w-full rounded-lg hover:ml-1 relative overflow-hidden hover:text-primary-50 transition-all duration-500 group cursor-pointer isolate"
            :class="[
              $route.name === routeLine.name
                ? 'bg-primary-80 , text-neutral-10'
                : 'text-neutral-20',
            ]"
          >
            <svg
              :class="[$route.name === routeLine.name ? 'text-primary' : 'text-neutral-20']"
              class="w-5 h-5 transition duration-300 group-hover:text-primary-50 flex-shrink-0"
              viewBox="0 0 24 24"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path :d="routeLine.icon" />
            </svg>
            <span
              aria-hidden="true"
              class="bg-primary-80 border border-primary-70 rounded-lg absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 z-[-1]"
            ></span>
            <span
              class="ml-3 text-sm transition-all duration-300 ease-in-out overflow-hidden whitespace-nowrap"
              :class="isSidebarExpanded ? 'max-w-xs opacity-100 delay-500' : 'max-w-0 opacity-0'"
            >
              {{ routeLine.title }}
            </span>
          </router-link>
        </li>
      </ul>
    </section>

    <!-- menu autre -->
    <section class="px-5 pb-4" v-if="isSuperAdmin && isSidebarExpanded">
      <p
        class="text-xs font-medium text-neutral-30 mb-2.5 transition-all duration-300 ease-in-out"
        :class="isSidebarExpanded ? 'opacity-100 delay-300' : 'opacity-0'"
      >
        AUTRES
      </p>
      <ul class="space-y-2 font-medium">
        <!-- Fin Administration -->

        <MenuDropdownSideBar :title="isSidebarExpanded ? 'paramètres' : ''" :icon="Settings">
          <div class="ml-5">
            <li
              class="items-center flex transition-all duration-300 ease-in-out my-1"
              v-for="routeRequestLine in routeParametersLines"
            >
              <router-link
                :to="{ name: routeRequestLine.name }"
                class="flex items-center p-2 w-full text-[#666666] rounded-lg hover:ml-1 relative hover:text-primary-50 overflow-hidden transition-all duration-500 group cursor-pointer isolate"
                :class="[
                  $route.name === routeRequestLine.name
                    ? 'bg-neutral-80 , text-primary-50'
                    : 'text-neutral-20',
                ]"
              >
                <svg
                  :class="[
                    $route.name === routeRequestLine.name ? 'text-primary' : 'text-neutral-20',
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
                  class="bg-primary-80 border border-primary-70 rounded-lg absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 z-[-1]"
                ></span>
                <span
                  class="ml-3 text-sm transition-all duration-300 ease-in-out overflow-hidden whitespace-nowrap"
                  :class="
                    isSidebarExpanded ? 'max-w-xs opacity-100 delay-300' : 'max-w-0 opacity-0'
                  "
                >
                  {{ routeRequestLine.title }}
                </span>
              </router-link>
            </li>
          </div>
        </MenuDropdownSideBar>
        <MenuDropdownSideBar title="Développeurs" :icon="Code">
          <div class="ml-5">
            <li
              class="items-center flex transition-all duration-300 ease-in-out my-1"
              v-for="routeRequestLine in routeDevelopersLines"
            >
              <router-link
                :to="{ name: routeRequestLine.name }"
                class="flex items-center p-2 w-full text-[#666666] rounded-lg hover:ml-1 relative hover:text-primary-50 transition-all overflow-hidden duration-500 group cursor-pointer isolate"
                :class="[
                  $route.name === routeRequestLine.name
                    ? 'bg-neutral-80 , text-primary-50'
                    : 'text-neutral-20',
                ]"
              >
                <svg
                  :class="[
                    $route.name === routeRequestLine.name ? 'text-primary' : 'text-neutral-20',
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
                  class="bg-primary-80 border border-primary-70 rounded-lg absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 z-[-1]"
                ></span>
                <span
                  class="ml-3 text-sm transition-all duration-300 ease-in-out overflow-hidden whitespace-nowrap"
                  :class="
                    isSidebarExpanded ? 'max-w-xs opacity-100 delay-300' : 'max-w-0 opacity-0'
                  "
                >
                  {{ routeRequestLine.title }}
                </span>
              </router-link>
            </li>
          </div>
        </MenuDropdownSideBar>
      </ul>
    </section>
  </main>
</template>

<script setup lang="ts">
import { AppRoute } from '@/core/constants/app-route'
import { useAuthStore } from '@/features/auth/stores/useAuthStore'
import { useCountryStore } from '@/features/countries/stores/useCountryStore'
import { DashboardRouteApi } from '@/features/dashboard/services/dashboard-constants'
import MenuDropdownSideBar from '@/shared/components/MenuDropdownSideBar.vue'
import { useScopeStore } from '@/shared/composables/useScope'
import { Code, Send, Settings, type LucideProps } from 'lucide-vue-next'
import { storeToRefs } from 'pinia'
import { computed, inject, ref, watch, type ComputedRef, type FunctionalComponent } from 'vue'
import { useRoute } from 'vue-router'
import { sidebarStateKey } from '../layouts/provide-state-key'
import { UserRouteApi } from '@/features/usersManagement/services/user-constants'
import { TransactionRoutesApi } from '@/features/transactions/services/transaction-constants'
import { SwitchAggregatorsRouteApi } from '@/features/switchAggregators/services/switch-aggregators-constants'
import { CountriesUemoaRouteApi } from '@/features/countriesUemoa/services/countries-uemoa-constants'
import { CorridorsRouteApi } from '@/features/corridors/services/corridors-constants'
import { AggregatorRatesRouteApi } from '@/features/aggregatorRates/services/aggregator-rates-constants'
import { HorsUemoaRouteApi } from '@/features/horsUemoa/services/hors-uemoa-constants'
import { ConformityRouteApi } from '@/features/conformity/services/conformity-constants'
import { ExportRoutesApi } from '@/features/export/services/export-constants'
import { OverviewUemoaRouteApi } from '@/features/overviewUemoa/services/overview-uemoa-constants'
import { RepartitionUemoaRouteApi } from '@/features/repartitionUemoa/services/repartition-uemoa-constants'
import { ReportsUemoaRouteApi } from '@/features/reportsUemoa/services/reports-uemoa-constants'
import { WalletUemoaRouteApi } from '@/features/walletUemoa/services/wallet-uemoa-constants'
import { NotificationsUemoaRouteApi } from '@/features/notificationsUemoa/services/notifications-uemoa-constants'
import { SettingsUemoaRouteApi } from '@/features/settingsUemoa/services/settings-uemoa-constants'

const { isSidebarExpanded, toggleSidebarExpanded } = inject(sidebarStateKey)!

const { currentCountry } = storeToRefs(useCountryStore())
const { isCFA } = storeToRefs(useScopeStore())

const route = useRoute()

const indicatorPosition = ref(0)

const { isSuperAdmin, userPolicies } = storeToRefs(useAuthStore())

watch(
  () => route.name,
  (n, o) => {
    // console.log("change");

    const index = routeMainLines.value.findIndex((item) => item.name === n)
    indicatorPosition.value = index * 40
  },
)

const filteredRouteMainLinesByRoleAuth = computed(() => {
  if (isSuperAdmin.value) {
    return routeMainLines.value
  }
  return routeMainLines.value.filter((routeLine) =>
    userPolicies.value?.some((policy) => policy.object === routeLine.v1_object),
  )
})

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

  {
    title: 'Transactions',
    name: AppRoute.TRANSACTIONS.name,
    v1_object: TransactionRoutesApi.default,
    iconLucid: Send,
    icons: [
      'M3.89681 16.1033C4.25922 16.4657 4.8468 16.4657 5.20921 16.1033L14.519 6.79349V13.8331C14.519 14.3457 14.9345 14.7612 15.447 14.7612C15.9595 14.7612 16.375 14.3457 16.375 13.8331V4.55308C16.375 4.04056 15.9595 3.62508 15.447 3.62508H6.16693C5.65441 3.62508 5.23892 4.04056 5.23892 4.55308C5.23892 5.06561 5.65441 5.48109 6.16693 5.48109H13.2066L3.89681 14.7909C3.5344 15.1533 3.5344 15.7409 3.89681 16.1033Z',
    ],
    show: true,
    has_children: true,
    sub_routes: [
      {
        title: 'Transactions récentes',
        name: AppRoute.TRANSACTIONS.name,
        v1_object: TransactionRoutesApi.default,

        icons: [
          'M17.0020048,13 C17.5542895,13 18.0020048,13.4477153 18.0020048,14 C18.0020048,14.5128358 17.6159646,14.9355072 17.1186259,14.9932723 L17.0020048,15 L5.41700475,15 L8.70911154,18.2928932 C9.0695955,18.6533772 9.09732503,19.2206082 8.79230014,19.6128994 L8.70911154,19.7071068 C8.34862757,20.0675907 7.78139652,20.0953203 7.38910531,19.7902954 L7.29489797,19.7071068 L2.29489797,14.7071068 C1.69232289,14.1045317 2.07433707,13.0928192 2.88837381,13.0059833 L3.00200475,13 L17.0020048,13 Z M16.6128994,4.20970461 L16.7071068,4.29289322 L21.7071068,9.29289322 C22.3096819,9.8954683 21.9276677,10.9071808 21.1136309,10.9940167 L21,11 L7,11 C6.44771525,11 6,10.5522847 6,10 C6,9.48716416 6.38604019,9.06449284 6.88337887,9.00672773 L7,9 L18.585,9 L15.2928932,5.70710678 C14.9324093,5.34662282 14.9046797,4.77939176 15.2097046,4.38710056 L15.2928932,4.29289322 C15.6533772,3.93240926 16.2206082,3.90467972 16.6128994,4.20970461 Z',
        ],
        show: true,
      },
    ],
  },
  {
    title: 'Switch des agrégateurs',
    name: AppRoute.AGGREGATOR_SWITCH.name,
    v1_object: SwitchAggregatorsRouteApi.default,
    iconLucid: undefined,
    icons: [
      'M16.6669 10.45V12.5917C16.6804 13.4325 16.3614 14.2447 15.7794 14.8517C15.1974 15.4587 14.3993 15.8115 13.5586 15.8333H5.33359L6.50026 17.1667C6.61339 17.2859 6.67645 17.444 6.67645 17.6083C6.67645 17.7727 6.61339 17.9308 6.50026 18.05C6.44708 18.1041 6.38345 18.1467 6.31325 18.1754C6.24304 18.204 6.16774 18.2181 6.09193 18.2167C6.00836 18.2164 5.92579 18.1985 5.84967 18.164C5.77354 18.1295 5.70558 18.0793 5.65026 18.0167L3.44193 15.5167C3.34274 15.4005 3.28824 15.2528 3.28824 15.1C3.28824 14.9472 3.34274 14.7995 3.44193 14.6833L5.65026 12.4333C5.70457 12.3779 5.7694 12.3339 5.84095 12.3038C5.91249 12.2737 5.98932 12.2582 6.06693 12.2582C6.14453 12.2582 6.22136 12.2737 6.29291 12.3038C6.36445 12.3339 6.42928 12.3779 6.48359 12.4333C6.59672 12.5526 6.65979 12.7106 6.65979 12.875C6.65979 13.0394 6.59672 13.1974 6.48359 13.3167L5.20026 14.5917H13.5336C14.0538 14.5807 14.5484 14.3641 14.9092 13.9893C15.27 13.6144 15.4675 13.1119 15.4586 12.5917V10.45C15.4586 10.2909 15.5218 10.1383 15.6343 10.0257C15.7469 9.91321 15.8995 9.85 16.0586 9.85C16.2177 9.85 16.3703 9.91321 16.4829 10.0257C16.5954 10.1383 16.6586 10.2909 16.6586 10.45H16.6669ZM14.1669 1.95833C14.0561 1.84841 13.9063 1.78674 13.7503 1.78674C13.5942 1.78674 13.4444 1.84841 13.3336 1.95833C13.2185 2.07657 13.1542 2.23503 13.1542 2.4C13.1542 2.56497 13.2185 2.72343 13.3336 2.84167L14.5503 4.1H6.38359C5.53778 4.11752 4.73332 4.46926 4.14615 5.0783C3.55897 5.68734 3.23686 6.50411 3.25026 7.35V9.36667C3.24023 9.45196 3.24837 9.53842 3.27415 9.62035C3.29993 9.70227 3.34276 9.77781 3.39983 9.84199C3.45691 9.90617 3.52692 9.95754 3.60528 9.99272C3.68363 10.0279 3.76854 10.0461 3.85443 10.0461C3.94031 10.0461 4.02523 10.0279 4.10358 9.99272C4.18193 9.95754 4.25195 9.90617 4.30902 9.84199C4.36609 9.77781 4.40893 9.70227 4.43471 9.62035C4.46049 9.53842 4.46863 9.45196 4.45859 9.36667V7.35C4.45307 7.09212 4.49854 6.8357 4.5924 6.59545C4.68626 6.3552 4.82665 6.13585 5.00552 5.95001C5.18439 5.76418 5.39821 5.6155 5.6347 5.51254C5.87119 5.40957 6.1257 5.35433 6.38359 5.35H14.7169L13.4919 6.6C13.3769 6.71824 13.3125 6.8767 13.3125 7.04167C13.3125 7.20664 13.3769 7.3651 13.4919 7.48333C13.5475 7.54231 13.6147 7.58906 13.6893 7.62063C13.7639 7.65219 13.8443 7.66787 13.9253 7.66667C14.001 7.66759 14.0762 7.65332 14.1463 7.62469C14.2164 7.59606 14.2801 7.55366 14.3336 7.5L16.5419 5.25C16.5988 5.19161 16.6436 5.12251 16.6737 5.04669C16.7037 4.97088 16.7184 4.88987 16.7169 4.80833C16.7203 4.64111 16.6574 4.47934 16.5419 4.35833L14.1669 1.95833Z',
    ],
    has_children: false,
    sub_routes: [],
    show: true,
  },
  {
    title: 'Corridors',
    name: AppRoute.CORRIDORS.name,
    v1_object: CorridorsRouteApi.local,
    iconLucid: undefined,
    icons: [
      'M10 1.667A8.333 8.333 0 1 0 10 18.333 8.333 8.333 0 0 0 10 1.667zm-1.25 13.308-3.75-3.75 1.183-1.183 2.567 2.558 5.317-5.317 1.183 1.192-6.5 6.5z',
    ],
    has_children: false,
    sub_routes: [],
    show: true,
  },
  {
    title: 'Pays UEMOA',
    name: AppRoute.COUNTRIES_UEMOA.name,
    v1_object: CountriesUemoaRouteApi.default,
    iconLucid: undefined,
    icons: [
      'M10 1.667A8.333 8.333 0 1 0 10 18.333 8.333 8.333 0 0 0 10 1.667zm0 1.25a7.066 7.066 0 0 1 2.358.406c-.23.23-.49.432-.642.692-.166.283-.183.617-.183.942 0 .308.075.633.283.875.209.241.525.375.842.375.2 0 .408-.058.567-.175l.475-.342c.158-.116.35-.183.55-.183.242 0 .475.1.642.275l.4.433c.033.033.058.075.083.117A7.067 7.067 0 0 1 17.083 10a7.05 7.05 0 0 1-.608 2.883l-.542-.283a1.25 1.25 0 0 0-1.683.533l-.383.725a1.25 1.25 0 0 0 .108 1.325l.283.392A7.09 7.09 0 0 1 10 17.083a7.09 7.09 0 0 1-3.258-.808l.283-.392a1.25 1.25 0 0 0 .109-1.325l-.384-.725a1.25 1.25 0 0 0-1.683-.533l-.542.283A7.05 7.05 0 0 1 2.917 10c0-.967.2-1.892.558-2.733l.4.3c.217.158.475.25.742.25.367 0 .716-.158.958-.433l.8-.917c.208-.241.316-.55.3-.858a1.25 1.25 0 0 0-.45-.892l-.3-.241A7.083 7.083 0 0 1 10 2.917z',
    ],
    has_children: false,
    sub_routes: [],
    show: true,
  },
  {
    title: 'Taux Agrégateurs',
    name: AppRoute.AGGREGATOR_RATES.name,
    v1_object: AggregatorRatesRouteApi.aggregators,
    iconLucid: undefined,
    icons: [
      'M10 1.667c-4.602 0-8.333 3.731-8.333 8.333S5.398 18.333 10 18.333 18.333 14.602 18.333 10 14.602 1.667 10 1.667zm.833 12.5H9.167v-5h1.666v5zm0-6.667H9.167V5.833h1.666V7.5z',
    ],
    has_children: false,
    sub_routes: [],
    show: true,
  },
  {
    title: 'Hors UEMOA',
    name: AppRoute.HORS_UEMOA.name,
    v1_object: HorsUemoaRouteApi.destinations,
    iconLucid: undefined,
    icons: [
      'M10 1.667A8.333 8.333 0 1 0 10 18.333 8.333 8.333 0 0 0 10 1.667zm0 1.25c1.158 0 2.391.95 3.3 2.75H6.7c.909-1.8 2.142-2.75 3.3-2.75zM6.317 7.083h7.366c.25.917.4 1.934.417 3H5.9c.017-1.066.167-2.083.417-3zM2.942 7.083h2.108c-.208.934-.325 1.942-.342 3H2.925a7.078 7.078 0 0 1 .017-3zM2.925 11.25h1.783c.017 1.058.134 2.066.342 3H2.942a7.078 7.078 0 0 1-.017-3zm2.975 0h8.2c-.017 1.075-.167 2.092-.417 3H6.317c-.25-.908-.4-1.925-.417-3zm9.392 0h1.783a7.078 7.078 0 0 1-.017 3h-2.108c.208-.934.325-1.942.342-3zm1.766-1.167h-1.783c-.017-1.058-.134-2.066-.342-3h2.108a7.078 7.078 0 0 1 .017 3zm-5.225 5.334c-.909 1.8-2.142 2.75-3.3 2.75s-2.391-.95-3.3-2.75h6.6zm1.625 0h2.025a7.066 7.066 0 0 1-3.542 2.575c.6-.75 1.109-1.617 1.517-2.575zm-8.925 0c.408.958.917 1.825 1.517 2.575A7.066 7.066 0 0 1 2.533 15.417H4.558zM15.467 7.083h-2.025a14.566 14.566 0 0 0-1.517-2.575 7.066 7.066 0 0 1 3.542 2.575zM8.075 4.508A14.566 14.566 0 0 0 6.558 7.083H4.533a7.066 7.066 0 0 1 3.542-2.575z',
    ],
    has_children: false,
    sub_routes: [],
    show: true,
  },
  {
    title: 'Conformite',
    name: AppRoute.CONFORMITY.name,
    v1_object: ConformityRouteApi.kyc,
    iconLucid: undefined,
    icons: [
      'M10 1.75C5.44 1.75 1.75 5.44 1.75 10S5.44 18.25 10 18.25 18.25 14.56 18.25 10 14.56 1.75 10 1.75zm0 1.5c3.728 0 6.82 2.56 7.668 6.007L5.257 17.668A7.48 7.48 0 0 1 2.25 10c0-4.273 3.477-7.75 7.75-7.75zm0 15.5a7.478 7.478 0 0 1-4.668-1.632L14.743 7.257A7.478 7.478 0 0 1 17.75 10c0 4.273-3.477 7.75-7.75 7.75z',
    ],
    has_children: false,
    sub_routes: [],
    show: true,
  },
  {
    title: 'Export Financier',
    name: AppRoute.EXPORT.name,
    v1_object: ExportRoutesApi.default,
    iconLucid: undefined,
    icons: ['M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z'],
    has_children: false,
    sub_routes: [],
    show: true,
  },
  {
    title: "Vue d'ensemble UEMOA",
    name: AppRoute.OVERVIEW_UEMOA.name,
    v1_object: OverviewUemoaRouteApi.default,
    iconLucid: undefined,
    icons: ['M3 3h7v7H3V3zm0 11h7v7H3v-7zm11-11h7v7h-7V3zm0 11h7v7h-7v-7z'],
    has_children: false,
    sub_routes: [],
    show: true,
  },
  {
    title: 'Repartition UEMOA',
    name: AppRoute.REPARTITION_UEMOA.name,
    v1_object: RepartitionUemoaRouteApi.default,
    iconLucid: undefined,
    icons: [
      'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z',
    ],
    has_children: false,
    sub_routes: [],
    show: true,
  },
  {
    title: 'Rapports et Analyses',
    name: AppRoute.REPORTS_UEMOA.name,
    v1_object: ReportsUemoaRouteApi.default,
    iconLucid: undefined,
    icons: [
      'M9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4zm2.5 2.25h-15v-15h15v15zm0-17.25h-15c-1.38 0-2.5 1.12-2.5 2.5v15c0 1.38 1.12 2.5 2.5 2.5h15c1.38 0 2.5-1.12 2.5-2.5v-15c0-1.38-1.12-2.5-2.5-2.5z',
    ],
    has_children: false,
    sub_routes: [],
    show: true,
  },
  {
    title: 'Portefeuilles',
    name: AppRoute.WALLET_UEMOA.name,
    v1_object: WalletUemoaRouteApi.default,
    iconLucid: undefined,
    icons: [
      'M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z',
    ],
    has_children: false,
    sub_routes: [],
    show: true,
  },
  {
    title: 'Notifications',
    name: AppRoute.NOTIFICATIONS_UEMOA.name,
    v1_object: NotificationsUemoaRouteApi.default,
    iconLucid: undefined,
    icons: [
      'M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z',
    ],
    has_children: false,
    sub_routes: [],
    show: true,
  },
  {
    title: 'Parametres',
    name: AppRoute.SETTINGS_UEMOA.name,
    v1_object: SettingsUemoaRouteApi.default,
    iconLucid: undefined,
    icons: [
      'M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z',
    ],
    has_children: false,
    sub_routes: [],
    show: true,
  },
  {
    title: "Coffres d'Épargne",
    name: AppRoute.SAVINGS_ACCOUNT.name,
    v1_object: 'savings-account',
    iconLucid: undefined,
    icons: [
      'M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z',
    ],
    has_children: false,
    sub_routes: [],
    show: true,
  },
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
  show: boolean
}[] = [
  {
    title: 'Roles Administration',
    name: AppRoute.ADMIN_ROLES_MANAGEMENT.name,
    icon: 'M16.2337 3.67516H13.3337C13.3084 3.14063 13.0808 2.63572 12.697 2.26279C12.3132 1.88985 11.802 1.6768 11.267 1.66682H9.29199C8.75338 1.66835 8.23594 1.87677 7.84665 2.24901C7.45736 2.62124 7.22597 3.12882 7.20033 3.66682H3.76699C3.04351 3.66903 2.35042 3.95798 1.83962 4.47034C1.32882 4.9827 1.04199 5.67667 1.04199 6.40016V10.1335C1.0428 10.4699 1.11792 10.8019 1.26198 11.1059C1.40604 11.4098 1.61548 11.6782 1.87533 11.8918V15.9668C1.87533 16.5746 2.11677 17.1575 2.54654 17.5873C2.97631 18.017 3.5592 18.2585 4.16699 18.2585H15.8337C16.4414 18.2585 17.0243 18.017 17.4541 17.5873C17.8839 17.1575 18.1253 16.5746 18.1253 15.9668V11.8918C18.3852 11.6782 18.5946 11.4098 18.7387 11.1059C18.8827 10.8019 18.9578 10.4699 18.9587 10.1335V6.40016C18.9565 5.67812 18.6687 4.98628 18.1581 4.47572C17.6475 3.96516 16.9557 3.67736 16.2337 3.67516ZM9.29199 2.92516H11.267C11.4743 2.92412 11.6745 3.00039 11.8286 3.13907C11.9827 3.27775 12.0796 3.46889 12.1003 3.67516H8.45866C8.47939 3.46889 8.57625 3.27775 8.73035 3.13907C8.88444 3.00039 9.08469 2.92412 9.29199 2.92516ZM2.29199 6.40016C2.29199 6.00896 2.44739 5.63379 2.72401 5.35717C3.00063 5.08056 3.3758 4.92516 3.76699 4.92516H16.267C16.6582 4.92516 17.0334 5.08056 17.31 5.35717C17.5866 5.63379 17.742 6.00896 17.742 6.40016V10.1335C17.7432 10.3251 17.6897 10.5131 17.5879 10.6755C17.486 10.8378 17.34 10.9678 17.167 11.0502L17.0337 11.1085C16.9279 11.1521 16.8147 11.1747 16.7003 11.1752H3.33366C3.21928 11.1747 3.10607 11.1521 3.00033 11.1085L2.86699 11.0502C2.69395 10.9678 2.54795 10.8378 2.44612 10.6755C2.34428 10.5131 2.29082 10.3251 2.29199 10.1335V6.40016ZM16.8753 12.4168V15.9668C16.8753 16.2431 16.7656 16.508 16.5702 16.7034C16.3749 16.8987 16.1099 17.0085 15.8337 17.0085H4.16699C3.89072 17.0085 3.62577 16.8987 3.43042 16.7034C3.23507 16.508 3.12533 16.2431 3.12533 15.9668V12.4168H16.8753ZM8.47533 10.1585C8.47533 9.99273 8.54117 9.83376 8.65838 9.71655C8.77559 9.59934 8.93457 9.53349 9.10033 9.53349H11.4587C11.6244 9.53349 11.7834 9.59934 11.9006 9.71655C12.0178 9.83376 12.0837 9.99273 12.0837 10.1585C12.0837 10.3243 12.0178 10.4832 11.9006 10.6004C11.7834 10.7176 11.6244 10.7835 11.4587 10.7835H9.10033C8.93524 10.7813 8.77752 10.7148 8.66077 10.598C8.54402 10.4813 8.47748 10.3236 8.47533 10.1585Z',
    show: true,
  },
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
