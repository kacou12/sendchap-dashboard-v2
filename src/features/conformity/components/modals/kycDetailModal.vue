<template>
  <CommonModal v-model:open="open">
    <template #trigger>
      <button
        class="p-1.5 rounded-md hover:bg-neutral-100 transition-colors text-neutral-500 hover:text-neutral-700"
        title="Voir la vérification"
      >
        <Eye class="w-4 h-4" />
      </button>
    </template>

    <template #title>
      <div class="flex flex-col gap-0.5">
        <div class="flex items-center gap-2">
          <ShieldCheck class="w-4 h-4 text-primary" />
          <span>Verification KYC - {{ verification.id }}</span>
        </div>
        <p class="text-sm font-normal text-muted-foreground">
          {{ verification.user_name }} - {{ verification.user_phone }}
        </p>
      </div>
    </template>

    <template #content>
      <div class="pb-4 space-y-4">
        <!-- Pays + Type -->
        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-lg border border-neutral-200 bg-secondary p-3 space-y-1">
            <p class="text-xs text-muted-foreground">Pays</p>
            <div class="flex items-center gap-2">
              <img
                :src="flagUrl"
                :alt="verification.country_iso"
                class="w-5 h-3.5 rounded-sm shadow-sm object-cover"
              />
              <span class="text-sm font-medium uppercase">{{ verification.country_iso }}</span>
            </div>
          </div>
          <div class="rounded-lg border border-neutral-200 bg-secondary p-3 space-y-1">
            <p class="text-xs text-muted-foreground">Type</p>
            <p class="text-sm font-medium">{{ verification.type }}</p>
          </div>
        </div>

        <!-- Documents soumis -->
        <div class="space-y-1.5">
          <p class="text-sm font-medium">Documents soumis</p>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="doc in verification.documents"
              :key="doc.type"
              class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-neutral-200 bg-white text-xs font-medium text-neutral-700"
            >
              <FileText class="w-3.5 h-3.5 text-neutral-400" />
              {{ doc.label }}
            </span>
          </div>
        </div>

        <!-- Commentaire -->
        <div class="space-y-1.5">
          <label class="text-sm font-medium">Commentaire <span class="text-muted-foreground font-normal">(optionnel)</span></label>
          <textarea
            v-model="comment"
            placeholder="Ajouter un commentaire..."
            rows="3"
            class="w-full px-3 py-2 rounded-lg border border-neutral-200 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
      </div>
    </template>

    <template #footer>
      <div class="flex gap-2 py-5 w-full">
        <Button
          class="flex-1 text-sm rounded-lg font-medium text-red-500 border-red-200 hover:bg-red-50"
          variant="outline"
          @click="handleReject"
        >
          <XCircle class="w-4 h-4 mr-1.5" />
          Rejeter
        </Button>
        <Button
          class="flex-1 text-sm rounded-lg bg-primary font-normal"
          variant="default"
          @click="handleApprove"
        >
          <CheckCircle class="w-4 h-4 mr-1.5" />
          Approuver
        </Button>
      </div>
    </template>
  </CommonModal>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Eye, ShieldCheck, FileText, XCircle, CheckCircle } from 'lucide-vue-next'
import CommonModal from '@/shared/components/common/commonModal.vue'
import { Button } from '@/shared/components/ui/button'
import type { KycVerification } from '../../services/conformity-type'

const props = defineProps<{ verification: KycVerification }>()
const emit = defineEmits<{
  approve: [id: string, comment: string]
  reject: [id: string, comment: string]
}>()

const open = ref(false)
const comment = ref('')

const flagUrl = computed(
  () => `https://flagcdn.com/w80/${props.verification.country_iso.toLowerCase()}.png`,
)

function handleApprove() {
  emit('approve', props.verification.id, comment.value)
  open.value = false
  comment.value = ''
}

function handleReject() {
  emit('reject', props.verification.id, comment.value)
  open.value = false
  comment.value = ''
}
</script>
