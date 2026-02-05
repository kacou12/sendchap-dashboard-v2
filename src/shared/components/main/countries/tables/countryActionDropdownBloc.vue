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
          <!-- 
                    <DialogTrigger as-child>
                        <DropdownMenuItem @click="contentModalAction = 'UPDATE'">Modifier</DropdownMenuItem>
                    </DialogTrigger> -->
          <DialogTrigger as-child>
            <DropdownMenuItem @click="contentModalAction = 'DELETE'">Supprimer</DropdownMenuItem>
          </DialogTrigger>
        </DropdownMenuContent>
      </DropdownMenu>

      <!-- USER ACCOUNT MODAL -->
      <DialogContent class="max-w-[90%] rounded-lg sm:max-w-[480px] font-worksans">
        <article v-if="contentModalAction == 'UPDATE'">
          <DialogHeader class="flex flex-row justify-between items-center">
            <DialogTitle>Modification du country</DialogTitle>

            <!-- CLOSE ICON SVG -->
            <DialogClose
              class="w-fit rounded-sm opacity-70 transition-opacity hover:opacity-100 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
            >
              <!-- <X class="w-4 h-4" />
                            <span class="sr-only">Close</span> -->
              <close-icon></close-icon>
            </DialogClose>
          </DialogHeader>
          <div class="text-sm px-6 my-8">
            <!-- content -->
            <!-- content -->
            <section class="space-y-2">
              <p class="text-sm text-neutral-20"></p>
              <Input
                type="title"
                id="title"
                placeholder="nom du pays"
                v-model="countryState.name"
                class=""
                required
              />
            </section>

            <section class="space-y-2">
              <p class="text-sm text-neutral-20">code du pays</p>
              <Input v-model="countryState.code" placeholder="225" />
            </section>
            <section class="space-y-2">
              <p class="text-sm text-neutral-20">iso code du pays</p>
              <Input v-model="countryState.iso_code" placeholder="CI" />
            </section>
            <section class="space-y-2">
              <p class="text-sm text-neutral-20">Longueur du number de téléphone</p>
              <Input v-model.number="countryState.phonenumber_length" placeholder="10" />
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
              @click="updateCountryHandler"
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
            <DialogTitle>Supprimer ce country</DialogTitle>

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
            <p>Etes vous sur de vouloir supprimer ce country ?</p>
          </div>
          <DialogFooter class="flex gap-2 px-6 pb-6">
            <!-- <Button class="flex-1 py-[22px]  text-sm rounded-lg" variant="outline">
                            Rejeter la verification
                        </Button> -->
            <Button
              class="flex-1 py-[22px] text-sm rounded-lg font-medium"
              variant="outline"
              @click="open = false"
            >
              Annuler
            </Button>
            <Button
              @click="deleteCountryHandler"
              class="flex-1 py-[22px] text-sm rounded-lg bg-primary font-normal"
              variant="default"
            >
              Confirmer
            </Button>
          </DialogFooter>
          <!-- <common-modal></common-modal> -->
        </article>
        <article v-else-if="contentModalAction == 'SHOW'">
          <DialogHeader class="flex flex-row justify-between items-center">
            <DialogTitle>Detail du country</DialogTitle>

            <!-- CLOSE ICON SVG -->
            <DialogClose
              class="w-fit rounded-sm opacity-70 transition-opacity hover:opacity-100 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
            >
              <!-- <X class="w-4 h-4" />
                            <span class="sr-only">Close</span> -->
              <close-icon></close-icon>
            </DialogClose>
          </DialogHeader>
          <div class="text-sm px-6 my-8">
            <!-- content -->
            <section class="space-y-2">
              <p class="text-sm text-neutral-20"></p>
              <Input
                disabled
                type="title"
                id="title"
                placeholder="nom du pays"
                v-model="countryState.name"
                class=""
                required
              />
            </section>

            <section class="space-y-2">
              <p class="text-sm text-neutral-20">code du pays</p>
              <Input disabled v-model="countryState.code" placeholder="225" />
            </section>
            <section class="space-y-2">
              <p class="text-sm text-neutral-20">iso code du pays</p>
              <Input disabled v-model="countryState.iso_code" placeholder="CI" />
            </section>
            <section class="space-y-2">
              <p class="text-sm text-neutral-20">Longueur du number de téléphone</p>
              <Input disabled v-model.number="countryState.phonenumber_length" placeholder="10" />
            </section>
          </div>
          <DialogFooter class="flex gap-2 px-6 pb-6">
            <!-- <Button class="flex-1 py-[22px] text-sm rounded-lg font-medium" variant="outline"
                            @click="open = false">
                            Annuler
                        </Button>
                        <Button @click.once="createCountryHandler"
                            class="flex-1 py-[22px] text-sm rounded-lg bg-primary font-normal" variant="default">
                            Confirmer
                        </Button> -->
          </DialogFooter>
          <!-- <common-modal></common-modal> -->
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
  useDeleteCountryMutation,
  useUpdateCountryMutation,
} from '@/composables/queries/useCountryQueries'

import { computed, ref } from 'vue'
import { useToast } from 'vue-toastification'
import Input from '@/shared/components/ui/input/Input.vue'
import type { CountryResponse, CountryUpdatePayload } from '@/services/country/country-type'

const { country } = defineProps<{
  country: CountryResponse
}>()
const { mutateAsync: updateCountry } = useUpdateCountryMutation(country.id)
const { mutateAsync: deleteCountry } = useDeleteCountryMutation(country.id)

const toast = useToast()

const countryState = ref<CountryUpdatePayload>({
  code: country.code,
  iso_code: country.iso_code,
  name: country.name,
  phonenumber_length: country.phonenumber_length,
})

// const createCountryHandler = async () => {
//     await updateUser({ active: false });
//     // open.value = false;
//     toast.success("L'utilisateur a bien été bloqué");
// };

const updateCountryHandler = async () => {
  await updateCountry(countryState.value)
  open.value = false
  toast.success('Le country a bien été modifié')
}

const deleteCountryHandler = async () => {
  await deleteCountry()
  open.value = false
  toast.success('Le country a bien été supprimé')
}

const open = ref(false)
const contentModalAction = ref<'SHOW' | 'UPDATE' | 'DELETE'>()

function copy(id: string) {
  navigator.clipboard.writeText(id)
}
</script>
