<template>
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

        <DialogTrigger
          as-child
       
        >
          <DropdownMenuItem @click="contentModalAction = 'UPDATE'">Modifier</DropdownMenuItem>
        </DialogTrigger>

        <DialogTrigger
          as-child
         
          "
        >
          <DropdownMenuItem @click="contentModalAction = 'DELETE'">Supprimer</DropdownMenuItem>
        </DialogTrigger>

        <DialogTrigger
          as-child
       
        >
          <DropdownMenuItem
        
          >
            Relancer la transaction
          </DropdownMenuItem>
        </DialogTrigger>
      </DropdownMenuContent>
    </DropdownMenu>

    <DialogContent
         :show-close-button="false"
      class="max-w-[90%] rounded-lg font-worksans sm:max-w-[520px]"
    >
      <CountryUemoaDetailsContent v-if="contentModalAction === 'SHOW'" :country="country">
        
      </CountryUemoaDetailsContent>

      <!-- Modifier -->
      <countryUemoaUpdateFormContent v-else-if="contentModalAction === 'UPDATE'" :country="country" mode="update">
      </countryUemoaUpdateFormContent>

  
      <!-- Supprimer -->
      <article v-else-if="contentModalAction == 'DELETE'">
          <DialogHeader class="flex flex-row justify-between items-center">
             <DialogTitle>Supprimer ce country</DialogTitle>

                <!-- CLOSE ICON SVG -->
              <DialogClose
                    class="w-fit rounded-sm opacity-70  transition-opacity hover:opacity-100  disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
                    <!-- <X class="w-4 h-4" />
                    <span class="sr-only">Close</span> -->
                    <CloseIcon></CloseIcon>

               </DialogClose>
          </DialogHeader>
          <div class="text-sm px-6   my-8  text-center">
                        <!-- content -->
                        <p>Etes vous sur de vouloir supprimer ce country ?</p>
          </div>
          <DialogFooter class="flex gap-2 px-6 pb-6 ">

                        <!-- <Button class="flex-1 py-[22px]  text-sm rounded-lg" variant="outline">
                            Rejeter la verification
                        </Button> -->
                        <Button class="flex-1 py-[22px] text-sm rounded-lg font-medium" variant="outline"
                            @click="open = false">
                            Annuler
                        </Button>
                        <Button @click="handleDelete()"
                            class="flex-1 py-[22px] text-sm rounded-lg bg-primary font-normal" variant="default">
                            Confirmer
                        </Button>
          </DialogFooter>
    </article>
    </DialogContent>
  </Dialog>
</template>

<script setup lang="ts">
import DialogContent from '@/shared/components/ui/dialog/DialogContent.vue'
import {
  DropdownMenu,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/shared/components/ui/dropdown-menu'
import { MoreHorizontal } from 'lucide-vue-next'
import { ref } from 'vue'
import { useDeleteCountryUemoaMutation } from '../../../composables/useCountriesUemoaQueries'
import type { CountryUemoaResponse } from '../../../services/countries-uemoa-type'
import Button from '@/shared/components/ui/button/Button.vue'
import Dialog from '@/shared/components/ui/dialog/Dialog.vue'
import DropdownMenuContent from '@/shared/components/ui/dropdown-menu/DropdownMenuContent.vue'
import DialogTrigger from '@/shared/components/ui/dialog/DialogTrigger.vue'
import DropdownMenuItem from '@/shared/components/ui/dropdown-menu/DropdownMenuItem.vue'
import countryUemoaUpdateFormContent from '../modals/countryUemoaFormContent.vue'
import CountryUemoaDetailsContent from '../modals/countryUemoaDetailsContent.vue'
import DialogHeader from '@/shared/components/ui/dialog/DialogHeader.vue'
import DialogTitle from '@/shared/components/ui/dialog/DialogTitle.vue'
import DialogClose from '@/shared/components/ui/dialog/DialogClose.vue'
import DialogFooter from '@/shared/components/ui/dialog/DialogFooter.vue'
import CloseIcon from '@/shared/components/svg/closeIcon.vue'

const open = ref(false)

const contentModalAction = ref<'SHOW' | 'UPDATE' | 'DELETE'>()


const props = defineProps<{ country: CountryUemoaResponse }>()

const { mutate: deleteMutate } = useDeleteCountryUemoaMutation()

function handleDelete() {
  // deleteMutate(props.country.id)
}
</script>
