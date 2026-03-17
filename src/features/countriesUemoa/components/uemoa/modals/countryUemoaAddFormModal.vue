<template>
  <CommonModal v-model:open="open" background-color="bg-white">
    <template #trigger>
      <slot />
    </template>

    <template #title>
      <div class="flex items-center gap-2">
        <Pencil v-if="mode === 'update'" class="w-4 h-4 text-primary" />
        <Plus v-else class="w-4 h-4 text-primary" />
        <span>{{ mode === 'update' ? `Modifier ${country?.name}` : 'Ajouter un pays' }}</span>
      </div>
    </template>

    <template #content>
      <section>
        <div class="pb-4 space-y-4">
          <section>
            <p class="text-sm font-normal text-muted-foreground mt-0.5">
              {{
                mode === 'update'
                  ? 'Modifiez les informations du pays'
                  : 'Renseignez les informations du nouveau pays'
              }}
            </p>
          </section>
          <!-- Nom + Code ISO -->
          <section class="grid grid-cols-2 gap-3">
            <div class="space-y-1.5">
              <label class="text-sm font-medium"
                >Nom du pays <span class="text-red-500">*</span></label
              >
              <input
                v-model="form.name"
                type="text"
                placeholder="ex: Sénégal"
                class="w-full h-10 px-3 rounded-lg border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
            <div class="space-y-1.5">
              <label class="text-sm font-medium"
                >Code ISO <span class="text-red-500">*</span></label
              >
              <input
                v-model="form.iso_code"
                type="text"
                placeholder="ex: SN"
                maxlength="2"
                class="w-full h-10 px-3 rounded-lg border border-neutral-200 text-sm uppercase focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
          </section>

          <!-- Capitale -->
          <!-- <section class="space-y-1.5">
            <label class="text-sm font-medium">Capitale</label>
            <input
              v-model="form.capitale"
              type="text"
              placeholder="ex: Dakar"
              class="w-full h-10 px-3 rounded-lg border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </section> -->

          <!-- Devise + Indicatif -->
          <section class="grid grid-cols-2 gap-3">
            <div class="space-y-1.5">
              <label class="text-sm font-medium">Devise</label>
              <CommonSelect
                v-model="form.devise"
                title="Devise"
                :elements="deviseSelectOptions"
                defaultWidth="w-full"
              />
            </div>
            <div class="space-y-1.5">
              <label class="text-sm font-medium"
                >Indicatif tél. <span class="text-red-500">*</span></label
              >
              <input
                v-model="form.code"
                type="text"
                placeholder="ex: 221"
                class="w-full h-10 px-3 rounded-lg border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
          </section>

          <!-- Nombre de chiffres -->
          <section class="space-y-1.5">
            <label class="text-sm font-medium"
              >Nombre de chiffres téléphone <span class="text-red-500">*</span></label
            >
            <CommonSelect
              v-model="phonenumberLengthStr"
              title="Nombre de chiffres"
              :elements="phonenumberOptions"
              defaultWidth="w-full"
            />
          </section>

          <!-- Opérateurs -->
          <section class="space-y-2">
            <label class="text-sm font-medium">Opérateurs Mobile Money</label>
            <div class="grid grid-cols-2 gap-2 h-[150px] overflow-y-scroll">
              <!-- Opérateurs catalogue -->
              <label
                v-for="op in UEMOA_OPERATORS_CATALOG"
                :key="op.id"
                class="flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-colors"
                :class="
                  selectedOperatorIds.includes(op.id)
                    ? 'border-primary bg-primary/5'
                    : 'border-neutral-200 hover:bg-neutral-90'
                "
              >
                <input
                  type="checkbox"
                  :value="op.id"
                  v-model="selectedOperatorIds"
                  class="accent-primary"
                />
                <img
                  v-if="op.logo"
                  :src="op.logo"
                  :alt="op.name"
                  class="w-5 h-5 rounded-full object-cover"
                  @error="($event.target as HTMLImageElement).style.display = 'none'"
                />
                <span class="text-sm font-medium">{{ op.name }}</span>
              </label>

              <!-- Opérateurs locaux -->
              <template v-for="op in localOperators" :key="op.id">
                <!-- Mode édition -->
                <div
                  v-if="editingOperatorId === op.id"
                  class="col-span-2 flex gap-2 p-3 rounded-lg border border-primary bg-primary/5"
                >
                  <input
                    v-model="operatorForm.name"
                    type="text"
                    placeholder="Nom de l'opérateur"
                    class="flex-1 h-8 px-2 rounded border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                  <input
                    v-model="operatorForm.imageUrl"
                    type="text"
                    placeholder="URL de l'image"
                    class="flex-1 h-8 px-2 rounded border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                  <button
                    type="button"
                    @click="saveEditOperator(op.id)"
                    class="h-8 px-2 rounded bg-primary text-white text-sm hover:bg-primary/90"
                  >
                    <Check class="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    @click="editingOperatorId = null"
                    class="h-8 px-2 rounded border border-neutral-200 text-sm hover:bg-neutral-50"
                  >
                    <X class="w-4 h-4" />
                  </button>
                </div>

                <!-- Mode affichage new elements add-->
                <label
                  v-else
                  class="flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-colors"
                  :class="
                    selectedOperatorIds.includes(op.id)
                      ? 'border-primary bg-primary/5'
                      : 'border-neutral-200 hover:bg-neutral-90'
                  "
                >
                  <input
                    type="checkbox"
                    :value="op.id"
                    v-model="selectedOperatorIds"
                    class="accent-primary"
                  />
                  <img
                    v-if="op.logo"
                    :src="op.logo"
                    :alt="op.name"
                    class="w-5 h-5 rounded-full object-cover"
                    @error="($event.target as HTMLImageElement).style.display = 'none'"
                  />
                  <span class="text-sm font-medium flex-1">{{ op.name }}</span>
                  <div class="flex gap-1 ml-auto" @click.prevent.stop>
                    <button
                      type="button"
                      @click.stop="startEditOperator(op)"
                      class="p-1 rounded hover:bg-neutral-100 text-neutral-400 hover:text-primary"
                    >
                      <Pencil class="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      @click.stop="removeLocalOperator(op.id)"
                      class="p-1 rounded hover:bg-neutral-100 text-neutral-400 hover:text-red-500"
                    >
                      <Trash2 class="w-3 h-3" />
                    </button>
                  </div>
                </label>
              </template>
            </div>

            <!-- Formulaire ajout -->
            <section
              v-if="showAddOperator"
              class="flex gap-2 p-3 rounded-lg border border-dashed border-primary/50 bg-primary/5"
            >
              <input
                v-model="operatorForm.name"
                type="text"
                placeholder="Nom de l'opérateur"
                class="flex-1 h-8 px-2 rounded border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
              <input
                v-model="operatorForm.imageUrl"
                type="text"
                placeholder="URL de l'image"
                class="flex-1 h-8 px-2 rounded border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
              <button
                type="button"
                @click="addLocalOperator"
                class="h-8 px-2 rounded bg-primary text-white text-sm hover:bg-primary/90"
              >
                <Check class="w-4 h-4" />
              </button>
              <button
                type="button"
                @click="cancelAddOperator"
                class="h-8 px-2 rounded border border-neutral-200 text-sm hover:bg-neutral-50"
              >
                <X class="w-4 h-4" />
              </button>
            </section>

            <button
              v-else
              type="button"
              @click="showAddOperator = true"
              class="flex items-center gap-1.5 text-sm text-primary hover:underline"
            >
              <Plus class="w-3.5 h-3.5" />
              Ajouter un opérateur
            </button>
          </section>
        </div>
      </section>
    </template>

    <template #footer>
      <section>
        <div class="flex gap-2 py-4">
          <Button variant="outline" class="flex-1 rounded-lg" @click="open = false">
            Annuler
          </Button>
          <Button
            class="flex-1 rounded-lg bg-primary gap-2"
            :disabled="isPending"
            @click="handleSubmit"
          >
            <Pencil v-if="mode === 'update'" class="w-4 h-4" />
            <Plus v-else class="w-4 h-4" />
            {{ isPending ? 'Enregistrement...' : 'Ajouter le pays' }}
          </Button>
        </div>
      </section>
    </template>
  </CommonModal>
</template>

<script setup lang="ts">
import { ref, reactive, watch, computed } from 'vue'
import { Pencil, Plus, Trash2, Check, X } from 'lucide-vue-next'
import { useToast } from 'vue-toastification'
import { Button } from '@/shared/components/ui/button'
import CommonModal from '@/shared/components/common/commonModal.vue'
import CommonSelect from '@/shared/components/common/commonSelect.vue'
import { UEMOA_OPERATORS_CATALOG } from '../../../mocks/countries-uemoa.mock'
import {
  useCreateCountryUemoaMutation,
  useUpdateCountryUemoaMutation,
} from '../../../composables/useCountriesUemoaQueries'
import type { CountryUemoaResponse } from '../../../services/countries-uemoa-type'

const props = defineProps<{
  country?: CountryUemoaResponse
  mode: 'create' | 'update'
}>()

const emit = defineEmits<{ saved: [] }>()

const toast = useToast()
const open = ref(false)

const deviseSelectOptions = [
  { value: 'XOF', name: 'XOF - Franc CFA' },
  { value: 'XAF', name: 'XAF - Franc CFA CEMAC' },
  { value: 'EUR', name: 'EUR - Euro' },
  { value: 'CAD', name: 'CAD - Dollar canadien' },
]

const phonenumberOptions = [7, 8, 9, 10].map((n) => ({ value: String(n), name: `${n} chiffres` }))

const initialForm = () => ({
  name: props.country?.name ?? '',
  iso_code: props.country?.iso_code ?? '',
  code: props.country?.code ?? '',
  capitale: props.country?.capitale ?? '',
  devise: props.country?.devise ?? 'XOF',
  phonenumber_length: props.country?.phonenumber_length ?? 8,
})

const form = reactive(initialForm())
const selectedOperatorIds = ref<string[]>(props.country?.operators.map((o) => o.id) ?? [])

const phonenumberLengthStr = computed({
  get: () => String(form.phonenumber_length),
  set: (v: string) => {
    form.phonenumber_length = Number(v)
  },
})

// Opérateurs locaux (ajoutés dans le formulaire, sans appel API)
type LocalOperator = { id: string; name: string; logo: string }
const localOperators = ref<LocalOperator[]>([])
const showAddOperator = ref(false)
const editingOperatorId = ref<string | null>(null)
const operatorForm = reactive({ name: '', imageUrl: '' })

function addLocalOperator() {
  if (!operatorForm.name.trim()) return
  const newOp: LocalOperator = {
    id: `local-${Date.now()}`,
    name: operatorForm.name.trim(),
    logo: operatorForm.imageUrl.trim(),
  }
  localOperators.value.push(newOp)
  selectedOperatorIds.value.push(newOp.id)
  operatorForm.name = ''
  operatorForm.imageUrl = ''
  showAddOperator.value = false
}

function removeLocalOperator(id: string) {
  localOperators.value = localOperators.value.filter((op) => op.id !== id)
  selectedOperatorIds.value = selectedOperatorIds.value.filter((opId) => opId !== id)
}

function startEditOperator(op: LocalOperator) {
  editingOperatorId.value = op.id
  operatorForm.name = op.name
  operatorForm.imageUrl = op.logo
}

function saveEditOperator(id: string) {
  const op = localOperators.value.find((o) => o.id === id)
  if (op) {
    op.name = operatorForm.name.trim()
    op.logo = operatorForm.imageUrl.trim()
  }
  editingOperatorId.value = null
  operatorForm.name = ''
  operatorForm.imageUrl = ''
}

function cancelAddOperator() {
  showAddOperator.value = false
  operatorForm.name = ''
  operatorForm.imageUrl = ''
}

watch(open, (val) => {
  if (val) {
    Object.assign(form, initialForm())
    selectedOperatorIds.value = props.country?.operators.map((o) => o.id) ?? []
    localOperators.value = []
    showAddOperator.value = false
    editingOperatorId.value = null
    operatorForm.name = ''
    operatorForm.imageUrl = ''
  }
})

const { mutateAsync: createMutate, isPending: isCreating } = useCreateCountryUemoaMutation()
const { mutateAsync: updateMutate, isPending: isUpdating } = useUpdateCountryUemoaMutation()

const isPending = props.mode === 'create' ? isCreating : isUpdating

async function handleSubmit() {
  try {
    const payload = {
      name: form.name,
      iso_code: form.iso_code.toUpperCase(),
      code: form.code,
      capitale: form.capitale,
      devise: form.devise,
      phonenumber_length: form.phonenumber_length,
      operator_ids: selectedOperatorIds.value,
    }

    if (props.mode === 'update' && props.country) {
      await updateMutate({ id: props.country.id, data: payload })
      toast.success('Pays mis à jour avec succès')
    } else {
      await createMutate(payload)
      toast.success('Pays créé avec succès')
    }

    open.value = false
    emit('saved')
  } catch {
    // Http gère déjà le toast d'erreur
  }
}
</script>
