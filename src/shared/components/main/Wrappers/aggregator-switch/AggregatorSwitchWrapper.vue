<script setup lang="ts">
import { useScopeStore } from '@/composables/useScope'
import { storeToRefs } from 'pinia'
import { computed, defineAsyncComponent, type Component } from 'vue'

const { isEurope } = storeToRefs(useScopeStore())

const AggregatorSwitchComponent = computed<Component>(() => {
  if (isEurope.value) {
    return defineAsyncComponent(
      () =>
        import(
          '@/views/AggregatorSwitch/aggregator-switch-remittance/AggregatorSwitchRemittanceView.vue'
        ),
    )
  }
  return defineAsyncComponent(() => import('@/views/AggregatorSwitch/AggregatorSwitchView.vue'))
})
</script>

<template>
  <div class="aggregator-switch-wrapper">
    <Suspense>
      <template #default>
        <component :is="AggregatorSwitchComponent" />
      </template>

      <template #fallback>
        <div class="loading">
          <p>Chargement du switch des agrégateurs...</p>
        </div>
      </template>
    </Suspense>
  </div>
</template>

<style scoped>
.aggregator-switch-wrapper {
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
