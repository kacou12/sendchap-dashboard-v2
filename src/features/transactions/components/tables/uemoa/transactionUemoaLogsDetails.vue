<template>
  <div class="h-[calc(100vh-325px)] overflow-y-auto px-6 py-4 space-y-0">
    <!-- Liste des logs -->
    <template v-if="logs.length > 0">
      <div class="space-y-2">
        <section
          v-for="(log, i) in logs"
          :key="log.id"
          class="p-5 rounded-lg bg-secondary/50"
          :class="{ ' border-neutral-200': i < logs.length - 1 }"
        >
          <!-- Ligne 1 : titre + badge action -->
          <div class="flex items-start justify-between gap-2 mb-1">
            <p class="font-semibold text-neutral-10 text-sm leading-snug">
              {{ logTitle(log) }}
            </p>
            <span
              class="shrink-0 text-xs px-2 py-0.5 rounded-md font-medium border"
              :style="actionStyle(log.action).style"
            >
              {{ actionStyle(log.action).label }}
            </span>
          </div>

          <!-- Ligne 2 : description -->
          <p class="text-neutral-30 text-xs mb-2.5">{{ logDescription(log) }}</p>

          <!-- Ligne 3 : utilisateur + date -->
          <div class="flex items-center gap-3 text-neutral-40 text-xs">
            <span class="flex items-center gap-1">
              <User class="w-3.5 h-3.5" />
              {{ userName(log) }}
            </span>
            <span class="flex items-center gap-1">
              <CalendarDays class="w-3.5 h-3.5" />
              {{ formatLogDate(log.created_at) }}
            </span>
          </div>
        </section>
      </div>
    </template>

    <!-- État vide -->
    <div
      v-else
      class="h-full flex flex-col items-center justify-center text-neutral-30 gap-2 text-sm"
    >
      <ScrollText class="w-8 h-8 text-neutral-60" />
      <p>Aucun log disponible</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'
import { CalendarDays, ScrollText, User } from 'lucide-vue-next'
import type { TransactionLogDetailsWeb } from '@/shared/types/transaction.types'

const { logs } = defineProps({
  logs: {
    type: Array as PropType<TransactionLogDetailsWeb[]>,
    required: true,
  },
})

// ─── Helpers ──────────────────────────────────────────────────────────────────

const LOGGABLE_LABELS: Record<string, string> = {
  Transaction: 'Transaction',
  User: 'Utilisateur',
  Country: 'Pays',
  Provider: 'Opérateur',
  GiftCard: 'Carte cadeau',
}

function logTitle(log: TransactionLogDetailsWeb): string {
  const entity = LOGGABLE_LABELS[log.loggable_type] ?? log.loggable_type
  switch (log.action) {
    case 'create':
      return `${entity} initiée`
    case 'update':
      return `${entity} mise à jour`
    case 'delete':
      return `${entity} supprimée`
    case 'relaunch':
      return `${entity} relancée`
    default:
      return entity
  }
}

function logDescription(log: TransactionLogDetailsWeb): string {
  switch (log.action) {
    case 'create':
      return 'Demande reçue et enregistrée avec succès'
    case 'update':
      return 'Les informations ont été mises à jour'
    case 'delete':
      return "L'entrée a été supprimée du système"
    case 'relaunch':
      return 'Nouvelle tentative de traitement initiée'
    default:
      return '—'
  }
}

type ActionStyle = { label: string; style: Record<string, string> }

function actionStyle(action: TransactionLogDetailsWeb['action']): ActionStyle {
  switch (action) {
    case 'create':
      return {
        label: 'Création',
        style: { background: '#E9F9F3', color: '#00bc7d', borderColor: '#D1EEE4' },
      }
    case 'update':
      return {
        label: 'Mise à jour',
        style: { background: '#E1F5FE', color: '#0288D1', borderColor: '#B3E5FC' },
      }
    case 'relaunch':
      return {
        label: 'Relance',
        style: { background: '#FEF1E8', color: '#ff6900', borderColor: '#FCDFCD' },
      }
    case 'delete':
      return {
        label: 'Suppression',
        style: { background: '#FFCDD2', color: '#D32F2F', borderColor: '#FF9E80' },
      }
    default:
      return {
        label: action,
        style: { background: '#F5F5F5', color: '#737373', borderColor: '#E5E5E5' },
      }
  }
}

function userName(log: TransactionLogDetailsWeb): string {
  const { firstname, lastname } = log.user
  const full = `${firstname} ${lastname}`.trim()
  return full || 'Système'
}

function formatLogDate(dateStr: string): string {
  return new Date(dateStr).toISOString().slice(0, 19).replace('T', ' ')
}
</script>
