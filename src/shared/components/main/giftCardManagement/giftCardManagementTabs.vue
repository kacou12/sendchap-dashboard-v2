<template>
  <Tabs default-value="PurchasingDetails" class="w-full" orientation="vertical">
    <TabsList class="md:w-auto grid md:flex w-full lg:w-fit grid-cols-1">
      <TabsTrigger class="text-xs md:text-sm w-full" value="PurchasingDetails">
        Détail des achats
      </TabsTrigger>
      <TabsTrigger
        v-if="
          hasActionPermission({
            v1_object: GiftCardRouteApi.getAll,
            v2_action: 'GET',
          })
        "
        class="text-xs md:text-sm w-full"
        value="cardManagement"
      >
        Gestion des cartes
      </TabsTrigger>
    </TabsList>
    <TabsContent value="PurchasingDetails">
      <PurchasingDetailsTab></PurchasingDetailsTab>
    </TabsContent>
    <TabsContent
      v-if="
        hasActionPermission({
          v1_object: GiftCardRouteApi.getAll,
          v2_action: 'GET',
        })
      "
      value="cardManagement"
    >
      <CardManagementTab></CardManagementTab>
    </TabsContent>
  </Tabs>
</template>

<script setup lang="ts">
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/components/ui/tabs'
import PurchasingDetailsTab from './PurchasingDetailsTab.vue'
import CardManagementTab from './cardManagementTab.vue'
import { useAuthStore } from '@/features/auth/stores/useAuthStore'
import { GiftCardRouteApi } from '@/services/giftcard/giftcard-constants'

const { hasActionPermission } = useAuthStore()
</script>
