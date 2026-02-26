<template>
  <div class="mt-6 font-worksans cardContainer">
    <div class="rounded-xl">
      <!-- Header -->
      <h2 class="text-base font-semibold text-neutral-10 mb-6">Informations du compte</h2>

      <!-- Info grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
        <div>
          <p class="text-sm text-neutral-40">Nom complet</p>
          <p class="text-sm font-semibold text-neutral-10 mt-1">{{ fullName }}</p>
        </div>

        <div>
          <p class="text-sm text-neutral-40">Pays</p>
          <div class="flex items-center gap-2 mt-1">
            <img
              v-if="user?.country?.iso_code"
              :src="`https://flagcdn.com/16x12/${user.country.iso_code.toLowerCase()}.png`"
              :alt="user.country.name"
              class=""
            />
            <p class="text-sm font-semibold text-neutral-10">{{ user?.country?.name ?? 'N/A' }}</p>
          </div>
        </div>

        <div>
          <p class="text-sm text-neutral-40">Email</p>
          <p class="text-sm font-semibold text-neutral-10 mt-1">{{ user?.email ?? 'N/A' }}</p>
        </div>

        <div>
          <p class="text-sm text-neutral-40">Adresse</p>
          <p class="text-sm font-semibold text-neutral-10 mt-1">{{ address }}</p>
        </div>

        <div>
          <p class="text-sm text-neutral-40">Telephone</p>
          <p class="text-sm font-semibold text-neutral-10 mt-1">{{ formattedPhone }}</p>
        </div>

        <div>
          <p class="text-sm text-neutral-40">Membre depuis</p>
          <p class="text-sm font-semibold text-neutral-10 mt-1">{{ memberSince }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { userEuropeMockResponse } from '@/features/usersManagement/mocks/user-europe.mock.response'
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const userId = computed(() => route.params.id as string)

// TODO: Replace with real API data
const user = computed(() => {
  return userEuropeMockResponse.items.find((u) => u.id === userId.value)
})

const fullName = computed(() => {
  return `${user.value?.firstname ?? ''} ${user.value?.lastname ?? ''}`.trim() || 'N/A'
})

const formattedPhone = computed(() => {
  const phone = user.value?.phone
  if (!phone) return 'N/A'
  return phone.replace(/(\+\d{2})(\d)(\d{2})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4 $5 $6')
})

const address = computed(() => {
  // TODO: Replace with real address from API
  return '12 Rue de la Paix, 75002 Paris'
})

const memberSince = computed(() => {
  if (!user.value?.created_at) return 'N/A'
  return user.value.created_at.split('T')[0]
})
</script>
