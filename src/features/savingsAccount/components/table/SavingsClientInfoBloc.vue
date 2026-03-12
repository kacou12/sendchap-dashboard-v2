<template>
  <div class="flex items-center gap-2 min-w-[160px]">
    <img
      :src="client.user.country.flag"
      :alt="client.user.country.name"
      class="w-5 h-4 rounded-sm object-cover shrink-0"
    />
    <div>
      <p class="text-sm font-medium text-foreground leading-tight">
        {{ client.user.firstname }} {{ client.user.lastname }}
      </p>
      <p class="text-xs text-muted-foreground">{{ client.user.phone }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { SavingsAccountClient } from '../../services/savings-account-type'

defineProps<{ client: SavingsAccountClient }>()
</script>
