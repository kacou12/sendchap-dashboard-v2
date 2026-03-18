<template>
  <CommonModal v-model:open="open">
    <template #trigger>
      <Button class="gap-1.5 text-sm">
        <Plus :size="16" />
        Ajouter
      </Button>
    </template>

    <template #title>
      <div class="flex items-center gap-2">
        <Gift class="w-4 h-4" />
        Ajouter une carte cadeaux
      </div>
    </template>

    <template #content>
      <div class="space-y-3 font-worksans pt-1">
        <p class="text-sm text-muted-foreground">
          Configurez un nouveau type de carte cadeaux digitale
        </p>

        <!-- Type de carte -->
        <div class="space-y-1.5">
          <label class="text-sm font-medium">Type de carte</label>
          <input
            v-model="form.name"
            type="text"
            placeholder="Ex: Netflix, Apple, Spotify..."
            class="w-full h-9 rounded-md border border-input bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <!-- Région -->
        <div class="space-y-1.5">
          <label class="text-sm font-medium">Région</label>
          <CommonSelect
            v-model="form.region"
            title="Sélectionnez une région"
            :elements="regionOptions"
            default-width="w-full"
          />
        </div>
      </div>
    </template>

    <template #footer>
      <div class="flex gap-2 pb-4 w-full">
        <Button class="flex-1 text-sm rounded-lg" variant="outline" @click="open = false">
          Annuler
        </Button>
        <Button
          class="flex-1 text-sm rounded-lg gap-1.5"
          :disabled="!isValid"
          @click="handleCreate"
        >
          <Gift class="w-4 h-4" />
          Ajouter la carte
        </Button>
      </div>
    </template>
  </CommonModal>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { Gift, Plus } from 'lucide-vue-next'
import { Button } from '@/shared/components/ui/button'
import CommonModal from '@/shared/components/common/commonModal.vue'
import CommonSelect from '@/shared/components/common/commonSelect.vue'
import { useToast } from 'vue-toastification'
import { GIFT_CARD_REGION_OPTIONS } from '../../services/gift-card-management-constants'
import type { CreateGiftCardForm } from '../../services/gift-card-management-type'

const emit = defineEmits<{ done: [form: CreateGiftCardForm] }>()

const open = ref(false)
const toast = useToast()

const regionOptions = GIFT_CARD_REGION_OPTIONS.map((r) => ({ name: r.name, value: r.value }))

const form = reactive<CreateGiftCardForm>({ name: '', region: '' })

const isValid = computed(() => form.name.trim().length > 0 && form.region.length > 0)

const handleCreate = () => {
  if (!isValid.value) return
  emit('done', { name: form.name.trim(), region: form.region })
  toast.success(`Carte "${form.name}" ajoutée avec succès`)
  form.name = ''
  form.region = ''
  open.value = false
}
</script>
