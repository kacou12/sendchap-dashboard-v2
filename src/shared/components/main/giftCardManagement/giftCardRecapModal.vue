<template>
  <CommonModal v-model:open="open" backgroud-color="bg-white" :showDivider="false">
    <template #trigger>
      <Button
        variant="outline"
        class="h-full flex flex-col items-center p-2 justify-center gap-1 shadow border border-neutral-80 rounded-md"
      >
        <p class="text-clamp-md font-semibold text-primary">10 €</p>
        <p class="text-[16px] font-medium">8 000 F cfa</p>
      </Button>
    </template>

    <template #title> Récap de la carte </template>
    <template #content class=" ">
      <div class="space-y-3">
        <section class="rounded-xl border border-neutral-70 p-4 space-y-5">
          <article class="flex gap-4 items-center">
            <img :src="appleCard" alt="" />
            <p class="text-neutral-10 font-bold text-[16px] font-merriweathersans">Apple carte</p>
          </article>

          <article>
            <p class="text-sm text-neutral-40">Description</p>
            <p class="text-sm font-normal">
              Utilisez votre E-carte pour acheter apps, jeux, musique, films, séries, produits, et
              accessoires sur votre Store.
            </p>
          </article>
          <article class="space-y-2">
            <p class="text-sm text-neutral-40">Montant</p>
            <div class="flex justify-between">
              <p class="text-[16px] font-medium text-[#633DA5]">10 €</p>
              <p class="text-[16px] font-medium">8 000 F CFA</p>
            </div>
          </article>
        </section>

        <section class="rounded-xl border border-neutral-70 p-4 space-y-5">
          <p class="text-sm text-neutral-40">Comment ça marche</p>
          <article>
            <p class="text-sm text-neutral-10 font-semibold">1- Réception du code</p>
            <p class="text-sm font-normal">
              Après le paiement, vous recevrez le code sur la page de confirmation où consultez-le
              dans le détail de votre achat.
            </p>
          </article>
          <article>
            <p class="text-sm text-neutral-10 font-semibold">2- Ajout de la carte dans le Wallet</p>
            <ul class="text-sm font-normal">
              <li>Ouvrez l'application de votre store</li>
              <li>Allez dans les paramètres.</li>
              <li>Suivez les instructions pour ajouter le code de votre E-carte.</li>
            </ul>
          </article>

          <article>
            <p class="text-sm text-neutral-10 font-semibold">3- Utilisation de la carte</p>
            <p class="text-sm font-normal">
              Utilisez la E-carte dans de votre store pour acheter apps, jeux, musique, et bien plus
              encore.
            </p>
          </article>
        </section>
      </div>
    </template>

    <template #footer>
      <div class="w-full m-3">
        <Button
          class="w-full py-[22px] text-sm rounded-lg font-medium"
          variant="outline"
          @click="open = false"
        >
          Retour
        </Button>
      </div>
    </template>
  </CommonModal>
</template>
<script setup lang="ts">
import CommonButton from '@/components/buttons/commonButton.vue'
import CommonModal from '@/shared/components/common/commonModal.vue'
import { Button } from '@/shared/components/ui/button'
import type { GiftCardType, PurChasingCardType } from '@/interfaces/giftCard.interface'
import { ref, type PropType } from 'vue'

const appleCard = new URL('/src/assets/images/gift/apple-card.png', import.meta.url).href
const open = ref(false)
defineProps({
  // id: {
  //     type: String,
  //     required: true

  // },
  giftCard: {
    type: Object as PropType<GiftCardType>,
    required: false,
  },
})
</script>
