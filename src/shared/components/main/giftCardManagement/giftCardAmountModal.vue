<template>
  <CommonModal v-model:open="open" backgroud-color="bg-white" :showDivider="false">
    <template #trigger>
      <CommonButton
        type="outline"
        title="Voir détail"
        class="w-full text-sm rounded-lg border-primary text-primary font-normal"
      >
      </CommonButton>
    </template>

    <template #title> Apple card </template>
    <template #content class=" ">
      <section class="flex gap-4 items-center">
        <img :src="appleCard" alt="" />
        <p class="text-neutral-10 font-bold text-xl font-merriweathersans">Apple</p>
      </section>
      <p class="my-5">
        Utilisez votre carte Apple/iTunes pour acheter apps, jeux, musique, films, séries, produits,
        et accessoires.
      </p>

      <section class="flex gap-2 my-5">
        <div
          @click="setActiveCounty('france')"
          :class="[
            isActiveCounty('france')
              ? 'bg-[#3F51B5] text-white'
              : 'text-[#3F51B5] bg-[#e8eaf6]  border-[#C5CAE9]',
          ]"
          class="py-2 px-3 rounded-lg cursor-pointer transition-colors duration-300 border"
        >
          France
        </div>
        <div
          @click="setActiveCounty('usa')"
          :class="[
            isActiveCounty('usa')
              ? 'bg-[#3F51B5] text-white'
              : 'text-[#3F51B5] bg-[#e8eaf6]  border-[#C5CAE9]',
          ]"
          class="py-2 px-3 rounded-lg cursor-pointer transition-colors duration-300 border"
        >
          Etat Unis
        </div>
        <div
          @click="setActiveCounty('canada')"
          :class="[
            isActiveCounty('canada')
              ? 'bg-[#3F51B5] text-white'
              : 'text-[#3F51B5] bg-[#e8eaf6]  border-[#C5CAE9]',
          ]"
          class="py-2 px-3 rounded-lg cursor-pointer transition-colors duration-300 border"
        >
          Canada
        </div>
      </section>

      <section>
        <p class="font-semibold text-[16px] my-5">Choisissez le montant</p>
        <div class="grid grid-cols-2 gap-2">
          <!-- TODOD : ajouter les data dynamique dans le modal -->
          <GiftCardRecapModal></GiftCardRecapModal>
          <GiftCardRecapModal></GiftCardRecapModal>
          <GiftCardRecapModal></GiftCardRecapModal>
        </div>
      </section>
    </template>

    <template #footer>
      <!-- <div class="flex gap-2 px-6 py-5 w-full">


                <Button class="flex-1 py-[22px] text-sm rounded-lg font-medium" variant="outline" @click="open = false">
                    Fermer
                </Button>
                <Button class="flex-1 py-[22px] text-sm rounded-lg bg-primary font-normal" variant="default">
                    Voir le profil
                </Button>
            </div> -->
    </template>
  </CommonModal>
</template>
<script setup lang="ts">
import CommonButton from '@/components/buttons/commonButton.vue'
import CommonModal from '@/shared/components/common/commonModal.vue'
import { Button } from '@/shared/components/ui/button'
import { ref } from 'vue'
import GiftCardRecapModal from './giftCardRecapModal.vue'

const appleCard = new URL('/src/assets/images/gift/apple-card.png', import.meta.url).href
const open = ref(false)
defineProps({
  id: {
    type: String,
    required: true,
  },
})

const currentCountry = ref('france')
const setActiveCounty = (country: string) => (currentCountry.value = country)
const isActiveCounty = (country: string) => currentCountry.value == country
</script>
