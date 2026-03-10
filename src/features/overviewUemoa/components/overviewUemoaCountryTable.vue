<template>
  <div class="rounded-xl overflow-hidden">
    <!-- Table Header -->
    <div class="border-b border-secondary">
      <div
        class="grid grid-cols-[2fr_2fr_2fr_1fr_1fr_1fr] px-4 py-3 text-xs font-medium text-muted-foreground"
      >
        <span>Pays</span>
        <span>Collecte</span>
        <span>Transfert</span>
        <span class="text-center">Tx</span>
        <span class="text-center">Evol.</span>
        <span class="text-center">Actions</span>
      </div>
    </div>

    <Transition name="slide-fade" mode="out-in">
      <div :key="isLoading ? 'loading' : 'data'">
        <!-- Skeleton loading -->
        <template v-if="isLoading">
          <div
            v-for="i in 8"
            :key="i"
            class="grid grid-cols-[2fr_2fr_2fr_1fr_1fr_1fr] px-4 py-4 border-t border-neutral-100"
          >
            <div v-for="j in 6" :key="j" class="flex items-center">
              <div class="animate-pulse bg-gray-200 h-3 rounded w-4/5"></div>
            </div>
          </div>
        </template>

        <!-- Data rows -->
        <template v-else-if="countries.length">
          <section
            v-for="country in countries"
            :key="country.country_code"
            class="grid bg-secondary/50 rounded-lg my-3 grid-cols-[2fr_2fr_2fr_1fr_1fr_1fr] px-4 py-3.5 border-t border-neutral-100 transition-colors items-center"
          >
            <!-- Pays -->
            <section class="flex items-center gap-2.5 min-w-0">
              <img
                :src="`https://flagcdn.com/w40/${country.country_code.toLowerCase()}.png`"
                :alt="country.country_name"
                class="w-6 h-4 shrink-0"
              />
              <div class="min-w-0">
                <p class="text-sm font-medium text-foreground truncate">
                  {{ country.country_name }}
                </p>
                <p class="text-xs text-muted-foreground">{{ country.country_code }}</p>
              </div>
            </section>

            <!-- Collecte -->
            <OverviewUemoaCollectTransfertCell :amount="country.collect_amount" type="collect" />

            <!-- Transfert -->
            <OverviewUemoaCollectTransfertCell :amount="country.transfer_amount" type="transfer" />

            <!-- Tx -->
            <section class="text-center">
              <span class="text-sm font-medium text-foreground">
                {{ country.transaction_count.toLocaleString('fr-FR') }}
              </span>
            </section>

            <!-- Evolution -->
            <div class="flex justify-center">
              <span
                class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border"
                :style="evolutionStyle(country.evolution)"
              >
                {{ country.evolution >= 0 ? '+' : '' }}{{ country.evolution.toFixed(1) }}%
              </span>
            </div>

            <!-- Actions -->
            <div class="flex justify-center">
              <OverviewUemoaOperatorModal :country="country">
                <template #trigger>
                  <button
                    class="border inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-white text-black hover:bg-primary-50 hover:text-white transition-colors"
                  >
                    <Eye class="w-3.5 h-3.5" />
                    Details
                  </button>
                </template>
              </OverviewUemoaOperatorModal>
            </div>
          </section>

          <!-- Total UEMOA row -->
          <section
            class="grid grid-cols-[2fr_2fr_2fr_1fr_1fr_1fr] px-4 py-4 border rounded-xl border-primary-50/20 bg-primary-50/5 items-center"
          >
            <div>
              <p class="text-sm font-bold text-foreground">TOTAL UEMOA</p>
            </div>
            <div class="flex flex-col gap-0.5">
              <span class="text-base font-bold text-[#6C47FF]">{{
                formatAmount(totalCollect)
              }}</span>
              <span class="text-xs text-muted-foreground">XOF collectes</span>
            </div>
            <div class="flex flex-col gap-0.5">
              <span class="text-base font-bold text-[#0288D1]">{{
                formatAmount(totalTransfer)
              }}</span>
              <span class="text-xs text-muted-foreground">XOF transferes</span>
            </div>
            <div class="text-center flex flex-col gap-0.5">
              <span class="text-base font-bold text-foreground">{{
                totalTx.toLocaleString('fr-FR')
              }}</span>
              <span class="text-xs text-muted-foreground">transactions</span>
            </div>
            <div></div>
            <div></div>
          </section>
        </template>

        <!-- Empty state -->
        <template v-else>
          <div class="flex items-center justify-center py-16">
            <img src="@/assets/images/empty_table.gif" alt="" class="w-[120px] h-[120px]" />
          </div>
        </template>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Eye } from 'lucide-vue-next'
import type { OverviewUemoaCountryStats } from '../services/overview-uemoa-type'
import OverviewUemoaCollectTransfertCell from './overviewUemoaCollectTransfertCell.vue'
import OverviewUemoaOperatorModal from './overviewUemoaOperatorModal.vue'

const props = defineProps<{
  countries: OverviewUemoaCountryStats[]
  isLoading?: boolean
}>()

const totalCollect = computed(() => props.countries.reduce((sum, c) => sum + c.collect_amount, 0))
const totalTransfer = computed(() => props.countries.reduce((sum, c) => sum + c.transfer_amount, 0))
const totalTx = computed(() => props.countries.reduce((sum, c) => sum + c.transaction_count, 0))

function formatAmount(amount: number): string {
  if (amount >= 1_000_000_000) {
    return `${(amount / 1_000_000_000).toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} Mrd`
  }
  if (amount >= 1_000_000) {
    return `${Math.round(amount / 1_000_000)} M`
  }
  return new Intl.NumberFormat('fr-FR').format(amount)
}

function evolutionStyle(evolution: number) {
  if (evolution >= 0) {
    return {
      backgroundColor: '#E9F9F3',
      color: '#00bc7d',
      borderColor: '#D1EEE4',
    }
  }
  return {
    backgroundColor: '#FFCDD2',
    color: '#D32F2F',
    borderColor: '#FF9E80',
  }
}
</script>

<style scoped>
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.3s ease;
}
.slide-fade-enter-from {
  transform: translateX(20px);
  opacity: 0;
}
.slide-fade-leave-to {
  transform: translateX(-20px);
  opacity: 0;
}
</style>
