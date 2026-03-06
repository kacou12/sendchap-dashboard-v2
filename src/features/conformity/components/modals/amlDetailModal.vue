<template>
  <CommonModal v-model:open="open">
    <template #trigger>
      <button
        class="w-full h-full absolute inset-0"
        aria-label="Voir l'alerte AML"
      />
    </template>

    <template #title>
      <div class="flex flex-col gap-0.5">
        <div class="flex items-center gap-2">
          <AlertTriangle class="w-4 h-4 text-orange-500" />
          <span>Alerte AML - {{ alert.id }}</span>
        </div>
        <p class="text-sm font-normal text-muted-foreground">{{ alert.description }}</p>
      </div>
    </template>

    <template #content>
      <div class="pb-4 space-y-4">
        <!-- Utilisateur + Montant -->
        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-lg border border-neutral-200 bg-secondary p-3 space-y-1">
            <p class="text-xs text-muted-foreground">Utilisateur</p>
            <p class="text-sm font-semibold">{{ alert.user_name }}</p>
            <p class="text-xs text-muted-foreground">{{ alert.user_phone }}</p>
          </div>
          <div class="rounded-lg border border-neutral-200 bg-secondary p-3 space-y-1">
            <p class="text-xs text-muted-foreground">Montant concerné</p>
            <p class="text-sm font-semibold">{{ alert.amount.toLocaleString('fr-FR') }} XOF</p>
          </div>
        </div>

        <!-- Action a prendre -->
        <div class="space-y-1.5">
          <label class="text-sm font-medium">Action a prendre</label>
          <CommonSelect
            v-model="selectedAction"
            title="Selectionner une action"
            :elements="actionOptions"
            default-width="w-full"
          />
        </div>

        <!-- Commentaire -->
        <div class="space-y-1.5">
          <label class="text-sm font-medium">Commentaire</label>
          <textarea
            v-model="comment"
            placeholder="Documenter votre decision..."
            rows="3"
            class="w-full px-3 py-2 rounded-lg border border-neutral-200 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
      </div>
    </template>

    <template #footer>
      <div class="flex gap-2 py-5 w-full justify-end">
        <Button
          class="text-sm rounded-lg font-medium"
          variant="outline"
          @click="open = false"
        >
          Annuler
        </Button>
        <Button
          class="text-sm rounded-lg bg-primary font-normal"
          variant="default"
          :disabled="!selectedAction"
          @click="handleValidate"
        >
          Valider
        </Button>
      </div>
    </template>
  </CommonModal>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { AlertTriangle } from 'lucide-vue-next'
import CommonModal from '@/shared/components/common/commonModal.vue'
import CommonSelect from '@/shared/components/common/commonSelect.vue'
import { Button } from '@/shared/components/ui/button'
import type { AmlAlert, AmlAction } from '../../services/conformity-type'
import { AML_ACTIONS } from '../../services/conformity-type'

const props = defineProps<{ alert: AmlAlert }>()
const emit = defineEmits<{
  validate: [id: string, action: AmlAction, comment: string]
}>()

const open = ref(false)
const selectedAction = ref('')
const comment = ref('')

const actionOptions = AML_ACTIONS.map((a) => ({ name: a.name, value: a.value }))

function handleValidate() {
  if (!selectedAction.value) return
  emit('validate', props.alert.id, selectedAction.value as AmlAction, comment.value)
  open.value = false
  selectedAction.value = ''
  comment.value = ''
}
</script>
