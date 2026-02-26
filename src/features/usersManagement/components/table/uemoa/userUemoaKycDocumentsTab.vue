<template>
  <div class="cardContainer mt-6">
    <h2 class="text-base font-semibold text-neutral-10 mb-4">Documents KYC</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <!-- Pièce d'identité -->
      <section class="bg-secondary border rounded-xl p-4">
        <div class="flex items-center gap-2 mb-4">
          <FileText class="w-5 h-5 text-primary-40" />
          <h3 class="text-sm font-semibold text-neutral-10">Piece d'identite</h3>
        </div>
        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <span class="text-sm text-neutral-40">Type</span>
            <span class="text-sm font-medium text-neutral-10">Carte Nationale d'Identite</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-sm text-neutral-40">Numero</span>
            <span class="text-sm font-medium text-neutral-10">SN-12345678</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-sm text-neutral-40">Statut</span>
            <span
              v-if="user?.kyc_status === 'verified'"
              class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border border-success-dark text-success-dark"
            >
              Verifie
            </span>
            <span
              v-else
              class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border border-warning-dark text-warning-dark"
            >
              En attente
            </span>
          </div>
        </div>
      </section>

      <!-- Informations personnelles -->
      <section class="bg-secondary border rounded-xl p-4">
        <div class="flex items-center gap-2 mb-4">
          <UserRound class="w-5 h-5 text-primary-40" />
          <h3 class="text-sm font-semibold text-neutral-10">Informations personnelles</h3>
        </div>
        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <span class="text-sm text-neutral-40">Nom complet</span>
            <span class="text-sm font-medium text-neutral-10">{{ fullName }}</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-sm text-neutral-40">Date de naissance</span>
            <span class="text-sm font-medium text-neutral-10">N/A</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-sm text-neutral-40">Adresse</span>
            <span class="text-sm font-medium text-neutral-10">
              {{ user?.country?.name ?? 'N/A' }}
            </span>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { FileText, UserRound } from 'lucide-vue-next'
import { computed } from 'vue'
import type { UserUemoaResponse } from '../../../services/uemoa/user-uemoa-type'

const props = defineProps<{
  user: UserUemoaResponse
}>()

const fullName = computed(
  () => `${props.user.firstname ?? ''} ${props.user.lastname ?? ''}`.trim() || 'N/A',
)
</script>
