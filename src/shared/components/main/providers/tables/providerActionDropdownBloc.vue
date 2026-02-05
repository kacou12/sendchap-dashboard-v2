<template>
  <div class="">
    <Dialog v-model:open="open">
      <DropdownMenu>
        <DropdownMenuTrigger as-child>
          <Button variant="ghost" class="w-8 h-8 p-0 text-neutral-30">
            <span class="sr-only">Open menu</span>
            <MoreHorizontal class="w-4 h-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" class="text-xs text-neutral-10 font-worksans">
          <!-- OPEN USER ACCOUNT MODAL -->
          <DialogTrigger as-child>
            <DropdownMenuItem @click="contentModalAction = 'SHOW'">
              Voir les details
            </DropdownMenuItem>
          </DialogTrigger>

          <DialogTrigger as-child>
            <DropdownMenuItem @click="contentModalAction = 'UPDATE'">Modifier</DropdownMenuItem>
          </DialogTrigger>
          <DialogTrigger as-child>
            <DropdownMenuItem @click="contentModalAction = 'DELETE'">Supprimer</DropdownMenuItem>
          </DialogTrigger>
        </DropdownMenuContent>
      </DropdownMenu>

      <!-- USER ACCOUNT MODAL -->
      <DialogContent class="max-h-[90%] max-w-[90%] rounded-lg sm:max-w-[480px] font-worksans">
        <article v-if="contentModalAction == 'UPDATE'" class="flex flex-col">
          <DialogHeader class="flex flex-row justify-between items-center">
            <DialogTitle>Modification du provider</DialogTitle>

            <!-- CLOSE ICON SVG -->
            <DialogClose
              class="w-fit rounded-sm opacity-70 transition-opacity hover:opacity-100 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
            >
              <!-- <X class="w-4 h-4" />
                            <span class="sr-only">Close</span> -->
              <close-icon></close-icon>
            </DialogClose>
          </DialogHeader>
          <div class="text-sm px-6 my-8 h-[calc(100vh-300px)] overflow-y-auto">
            <!-- content -->
            <!-- content -->
            <section class="space-y-2">
              <p class="text-sm text-neutral-20">nom du provider</p>
              <Input
                type="title"
                id="title"
                placeholder="Titre"
                v-model="providerState.name"
                class=""
                required
              />
            </section>

            <section class="space-y-2">
              <p class="text-sm text-neutral-20">lien de l'image du provider</p>
              <Input v-model="providerState.image_url" placeholder="Lien de l'image" required />
            </section>

            <section class="space-y-2">
              <p class="text-sm text-neutral-20">Choix des aggregateurs de collecte (cash out)</p>
              <CommonMultiselect
                v-if="isFetched"
                v-model="providerState.cashout_issuer_used!"
                :options="
                  issuersData!.items.map((issuer) => ({ label: issuer.name, value: issuer.id }))
                "
                placeholder="Choix des aggregateurs"
                :animation="0.5"
                :max-count="2"
                variant="default"
              >
              </CommonMultiselect>
            </section>

            <section class="space-y-2">
              <p class="text-sm text-neutral-20">
                Choix des aggregateurs de transfert d'argent (cash in)
              </p>
              <CommonMultiselect
                v-if="isFetched"
                v-model="providerState.cashin_issuer_used!"
                :options="
                  issuersData!.items.map((issuer) => ({ label: issuer.name, value: issuer.id }))
                "
                placeholder="Choix des aggregateurs"
                :animation="0.5"
                :max-count="2"
                variant="default"
              >
              </CommonMultiselect>
            </section>

            <section class="space-y-2">
              <p class="text-sm text-neutral-20">Instructions</p>
              <Input v-model="providerState.instruction" placeholder="#150# " />
            </section>

            <div class="flex items-center justify-between">
              <section class="space-y-1">
                <p class="flex-1 text-neutral-20 text-sm">Disponiblité airtime</p>

                <div class="flex gap-3 w-full max-w-[512px] relative">
                  <CommonSwitch v-model="providerState.airtime_enabled"></CommonSwitch>
                </div>
              </section>
              <section class="space-y-1">
                <p class="flex-1 text-neutral-20 text-sm">Disponiblité transfert d'argent</p>

                <div class="flex gap-3 w-full max-w-[512px] relative">
                  <CommonSwitch v-model="providerState.money_transfer_enabled"></CommonSwitch>
                </div>
              </section>
            </div>

            <section class="space-y-2">
              <p class="text-sm text-neutral-20">Type de validation</p>
              <CommonSelect
                v-model="providerState.validation_type"
                border-color="border-neutral-60"
                default-width="w-full"
                class="w-full"
                title="Type de validation"
                :elements="[
                  { name: 'Link', value: 'link' },
                  { name: 'OTP', value: 'otp' },
                  { name: 'USSD', value: 'ussd' },
                  { name: 'IN APP', value: 'in_app' },
                ]"
              >
              </CommonSelect>
            </section>
            <section class="space-y-2">
              <p class="text-sm text-neutral-20">longueur de l'otp</p>
              <Input type="number" v-model="providerState.otp_length" placeholder="4" />
            </section>
            <section class="space-y-2">
              <p class="text-sm text-neutral-20">Extras</p>

              <ManageProviderExtras
                @update:items="updateItems"
                :initial-items="providerState.extra"
              />
            </section>
          </div>
          <DialogFooter class="flex gap-2 px-6 pb-6">
            <!-- <Button class="flex-1 py-[22px]  text-sm rounded-lg" variant="outline">
                            Rejeter la verification
                        </Button> -->
            <Button
              class="flex-1 md:py-[22px] text-sm rounded-lg font-medium"
              variant="outline"
              @click="open = false"
            >
              Annuler
            </Button>
            <Button
              @click="updateProviderHandler"
              class="flex-1 md:py-[22px] text-sm rounded-lg bg-primary font-normal"
              variant="default"
            >
              Confirmer
            </Button>
          </DialogFooter>
          <!-- <common-modal></common-modal> -->
        </article>
        <article v-else-if="contentModalAction == 'DELETE'">
          <DialogHeader class="flex flex-row justify-between items-center">
            <DialogTitle>Supprimer ce provider</DialogTitle>

            <!-- CLOSE ICON SVG -->
            <DialogClose
              class="w-fit rounded-sm opacity-70 transition-opacity hover:opacity-100 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
            >
              <!-- <X class="w-4 h-4" />
                            <span class="sr-only">Close</span> -->
              <close-icon></close-icon>
            </DialogClose>
          </DialogHeader>
          <div class="text-sm px-6 my-8 text-center">
            <!-- content -->
            <p>Etes vous sur de vouloir supprimer ce provider ?</p>
          </div>
          <DialogFooter class="flex gap-2 px-6 pb-6">
            <!-- <Button class="flex-1 py-[22px]  text-sm rounded-lg" variant="outline">
                            Rejeter la verification
                        </Button> -->
            <Button
              class="flex-1 md:py-[22px] text-sm rounded-lg font-medium"
              variant="outline"
              @click="open = false"
            >
              Annuler
            </Button>
            <Button
              @click="deleteProviderHandler"
              class="flex-1 md:py-[22px] text-sm rounded-lg bg-primary font-normal"
              variant="default"
            >
              Confirmer
            </Button>
          </DialogFooter>
          <!-- <common-modal></common-modal> -->
        </article>
        <article v-else-if="contentModalAction == 'SHOW'" class="flex flex-col">
          <DialogHeader class="flex flex-row justify-between items-center">
            <DialogTitle>Détail du provider</DialogTitle>

            <DialogClose
              class="w-fit rounded-sm opacity-70 transition-opacity hover:opacity-100 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
            >
              <close-icon></close-icon>
            </DialogClose>
          </DialogHeader>

          <div class="text-sm px-6 my-8 h-[calc(100vh-300px)] overflow-y-auto">
            <section class="space-y-2">
              <p class="text-sm text-neutral-20">nom du provider</p>
              <Input
                disabled
                type="title"
                id="title"
                placeholder="Titre"
                v-model="providerState.name"
                class=""
                required
              />
            </section>

            <section class="space-y-2">
              <p class="text-sm text-neutral-20">lien de l'image du provider</p>
              <Input
                disabled
                v-model="providerState.image_url"
                placeholder="Lien de l'image"
                required
              />
            </section>

            <section class="space-y-2">
              <p class="text-sm text-neutral-20">Choix des agrégateurs de prélèvement (cash out)</p>
              <CommonMultiselect
                disabled
                v-if="isFetched"
                v-model="providerState.cashout_issuer_used!"
                :options="
                  issuersData!.items.map((issuer) => ({ label: issuer.name, value: issuer.id }))
                "
                placeholder="Choix des agrégateurs"
                :animation="0.5"
                :max-count="2"
                variant="default"
              >
              </CommonMultiselect>
            </section>

            <section class="space-y-2">
              <p class="text-sm text-neutral-20">Choix des agrégateurs de collecte (cash in)</p>
              <CommonMultiselect
                disabled
                v-if="isFetched"
                v-model="providerState.cashin_issuer_used!"
                :options="
                  issuersData!.items.map((issuer) => ({ label: issuer.name, value: issuer.id }))
                "
                placeholder="Choix des agrégateurs"
                :animation="0.5"
                :max-count="2"
                variant="default"
              >
              </CommonMultiselect>
            </section>

            <div class="flex items-center justify-between my-2">
              <section class="space-y-1">
                <p class="flex-1 text-neutral-20 text-sm">Disponibilité airtime</p>
                <div class="flex gap-3 w-full max-w-[512px] relative">
                  <CommonSwitch disabled v-model="providerState.airtime_enabled"></CommonSwitch>
                </div>
              </section>
              <section class="space-y-1">
                <p class="flex-1 text-neutral-20 text-sm">Disponibilité transfert d'argent</p>
                <div class="flex gap-3 w-full max-w-[512px] relative">
                  <CommonSwitch disabled v-model="providerState.money_transfer_enabled">
                  </CommonSwitch>
                </div>
              </section>
            </div>

            <section class="space-y-2">
              <p class="text-sm text-neutral-20">Instructions</p>
              <Input disabled v-model="providerState.instruction" placeholder="#150# " />
            </section>

            <section class="space-y-2">
              <p class="text-sm text-neutral-20">longueur de l'otp</p>
              <Input disabled type="number" v-model="providerState.otp_length" placeholder="4" />
            </section>

            <section class="space-y-2">
              <p class="text-sm text-neutral-20">Type de validation</p>
              <CommonSelect
                disabled
                v-model="providerState.validation_type"
                border-color="border-neutral-60"
                default-width="w-full"
                class="w-full"
                title="Type de validation"
                :elements="[
                  { name: 'Link', value: 'link' },
                  { name: 'OTP', value: 'otp' },
                  { name: 'USSD', value: 'ussd' },
                ]"
              >
              </CommonSelect>
            </section>

            <section class="space-y-2">
              <p class="text-sm text-neutral-20">Extras</p>
              <div v-if="providerState.extra.length > 0">
                <div v-for="extra in providerState.extra" :key="extra" class="my-3">
                  <Input disabled :default-value="extra" placeholder="" />
                </div>
              </div>
              <div v-else>
                <p class="text-sm text-neutral-20">Aucun extra</p>
              </div>
            </section>
          </div>
          <DialogFooter class="flex gap-2 px-6 pb-6"> </DialogFooter>
        </article>
      </DialogContent>
    </Dialog>
  </div>
</template>
<script setup lang="ts">
import closeIcon from '@/shared/components/svg/closeIcon.vue'
import { Button } from '@/shared/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/components/ui/dropdown-menu'
import { MoreHorizontal } from 'lucide-vue-next'

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/shared/components/ui/dialog'
import DialogClose from '@/shared/components/ui/dialog/DialogClose.vue'
import {
  useDeleteProviderMutation,
  useUpdateProviderMutation,
} from '@/composables/queries/useProviderQueries'
import type { ProviderResponse } from '@/services/providers/provider-type'
import { computed, onMounted, ref, toRaw } from 'vue'
import { useToast } from 'vue-toastification'
import Input from '@/shared/components/ui/input/Input.vue'
import CommonSelect from '@/shared/components/common/commonSelect.vue'
import ManageProviderExtras from '../manageProviderExtras.vue'
import CommonMultiselect from '@/shared/components/common/commonMultiselect.vue'
import { useIssuersFiltersQuery } from '@/composables/queries/useIssuerQueries'
import CommonSwitch from '@/shared/components/common/commonSwitch.vue'

const { provider } = defineProps<{
  provider: ProviderResponse
}>()

const { data: issuersData, isFetched } = useIssuersFiltersQuery(100)
const { mutateAsync: updateProvider } = useUpdateProviderMutation(provider.id)
const { mutateAsync: deleteProvider } = useDeleteProviderMutation(provider.id)

const toast = useToast()

// const providerState = ref({ ...provider });
const providerState = ref({
  name: provider.name,
  image_url: provider.image_url,
  instruction: provider.instruction,
  validation_type: provider.validation_type == '' ? undefined : provider.validation_type,
  extra: toRaw(provider.extra) ?? [],
  cashout_issuer_used: provider.cashout_issuer_used ?? [],
  cashin_issuer_used: provider.cashin_issuer_used ?? [],
  otp_length: provider.otp_length,
  airtime_enabled: provider.airtime_enabled,
  money_transfer_enabled: provider.money_transfer_enabled,
})
onMounted(() => {
  const test = toRaw(provider.extra)

  const testb = { ...provider }
})
const updateItems = (items: string[]) => {
  providerState.value.extra = items
}

const updateProviderHandler = async () => {
  if (providerState.value.otp_length != undefined) {
    providerState.value.otp_length = Number(providerState.value.otp_length)
  }
  await updateProvider(providerState.value)
  open.value = false
  toast.success('Le provider a bien été modifié')
}

const deleteProviderHandler = async () => {
  await deleteProvider()
  open.value = false
  toast.success('Le provider a bien été supprimé')
}

const isBlocked = computed(() => {
  // return !user.active;
  return false
})

const open = ref(false)
const contentModalAction = ref<'SHOW' | 'UPDATE' | 'DELETE'>()

function copy(id: string) {
  navigator.clipboard.writeText(id)
}
</script>
