<script setup lang="ts">
import { useScopeStore } from '@/composables/useScope'
import { storeToRefs } from 'pinia'
import { computed, defineAsyncComponent, type Component } from 'vue'

const { scope, isEurope } = storeToRefs(useScopeStore())

/**
 * Lazy load uniquement le composant nécessaire selon le scope
 * Pour Afrique: affiche les filtres par réseau (providers)
 * Pour Europe: affiche les filtres par pays (countries)
 */
const RecentTransactionInProgressingWithSuccessWithdrawalComponent = computed<Component>(() => {
  if (isEurope.value) {
    return defineAsyncComponent(
      () =>
        import(
          '@/views/RecentTransactions/recent-transactions-remittance/RecentTransactionInProgressingWithSuccessWithdrawalRemittanceView.vue'
        ),
    )
  }
  return defineAsyncComponent(
    () =>
      import(
        '@/views/RecentTransactions/RecentTransactionInProgressingWithSuccessWithdrawalView.vue'
      ),
  )
})
</script>

<template>
  <div class="recent-transaction-in-progressing-wrapper">
    <Suspense>
      <template #default>
        <component :is="RecentTransactionInProgressingWithSuccessWithdrawalComponent" />
      </template>

      <template #fallback>
        <div class="loading">
          <p>Chargement des transactions en cours...</p>
        </div>
      </template>
    </Suspense>
  </div>
</template>

<style scoped>
.recent-transaction-in-progressing-wrapper {
  width: 100%;
  min-height: 100vh;
}

.loading {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 400px;
}
</style>
