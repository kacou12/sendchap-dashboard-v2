<template>
    <div
        class="fixed left-0 top-0 right-0 bottom-0 w-full h-screen bg-primary opacity-95 z-[100] flex justify-center items-center">
        <div class="text-center text-white">
            <!-- Cercle de progression -->
            <div class="relative w-32 h-32 mx-auto mb-6">
                <svg class="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
                    <!-- Cercle de fond -->
                    <circle cx="60" cy="60" r="50" stroke="rgba(255, 255, 255, 0.2)" stroke-width="8" fill="none" />
                    <!-- Cercle de progression -->
                    <circle cx="60" cy="60" r="50" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"
                        :stroke-dasharray="circumference" :stroke-dashoffset="strokeDashoffset"
                        class="transition-all duration-300 ease-in-out" />
                </svg>
                <!-- Pourcentage au centre -->
                <div class="absolute inset-0 flex items-center justify-center">
                    <span class="text-2xl font-bold text-white">{{ Math.round(percentage) }}%</span>
                </div>
            </div>

            <!-- Statistiques des transactions -->
            <div class="space-y-3">
                <h3 class="text-lg font-semibold mb-4">Traitement des transactions</h3>

                <div class="flex justify-center space-x-8 text-sm">
                    <!-- Transactions réussies -->
                    <div class="text-center">
                        <div class="flex items-center justify-center space-x-2">
                            <div class="w-3 h-3 bg-green-400 rounded-full"></div>
                            <span>Réussies</span>
                        </div>
                        <div class="font-bold text-lg mt-1">{{ successfulTransactions }}</div>
                    </div>

                    <!-- Transactions échouées -->
                    <div class="text-center">
                        <div class="flex items-center justify-center space-x-2">
                            <div class="w-3 h-3 bg-red-400 rounded-full"></div>
                            <span>Échouées</span>
                        </div>
                        <div class="font-bold text-lg mt-1">{{ failedTransactions }}</div>
                    </div>

                    <!-- Total -->
                    <div class="text-center">
                        <div class="flex items-center justify-center space-x-2">
                            <div class="w-3 h-3 bg-blue-400 rounded-full"></div>
                            <span>Total</span>
                        </div>
                        <div class="font-bold text-lg mt-1">{{ totalTransactions }}</div>
                    </div>
                </div>

                <!-- Barre de progression linéaire -->
                <div class="w-80 mx-auto">
                    <div class="flex justify-between text-xs mb-2">
                        <span>{{ processedTransactions }} / {{ totalTransactions }} transactions</span>
                        <span>{{ Math.round(percentage) }}%</span>
                    </div>
                    <div class="w-full bg-gray-700 rounded-full h-2">
                        <div class="bg-white h-2 rounded-full transition-all duration-300 ease-in-out"
                            :style="{ width: percentage + '%' }"></div>
                    </div>
                </div>

                <!-- Message de statut -->
                <div class="text-sm opacity-80 mt-4">
                    <span v-if="percentage < 100">Traitement en cours...</span>
                    <span v-else>Traitement terminé ✓</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount, ref, watch } from 'vue';

// Props du composant
interface Props {
    successfulTransactions?: number;
    failedTransactions?: number;
    totalTransactions?: number;
    percentage?: number;
    autoSimulate?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
    successfulTransactions: 0,
    failedTransactions: 0,
    totalTransactions: 100,
    percentage: 0,
    autoSimulate: false
});

// État local pour la simulation
const localSuccessful = ref(props.successfulTransactions);
const localFailed = ref(props.failedTransactions);
const localPercentage = ref(props.percentage);

// Valeurs calculées
const successfulTransactions = computed(() => localSuccessful.value);
const failedTransactions = computed(() => localFailed.value);
const totalTransactions = computed(() => props.totalTransactions);
const processedTransactions = computed(() => successfulTransactions.value + failedTransactions.value);
const percentage = computed(() =>
    totalTransactions.value > 0
        ? Math.min((processedTransactions.value / totalTransactions.value) * 100, 100)
        : localPercentage.value
);

// Calculs pour le cercle SVG
const radius = 50;
const circumference = 2 * Math.PI * radius;
const strokeDashoffset = computed(() =>
    circumference - (percentage.value / 100) * circumference
);

// Simulation automatique pour la démo
let simulationInterval: NodeJS.Timeout | null = null;

const startSimulation = () => {
    if (!props.autoSimulate) return;

    simulationInterval = setInterval(() => {
        if (processedTransactions.value < totalTransactions.value) {
            // 80% de chance de succès, 20% d'échec
            if (Math.random() < 0.8) {
                localSuccessful.value++;
            } else {
                localFailed.value++;
            }
        } else {
            if (simulationInterval) {
                clearInterval(simulationInterval);
            }
        }
    }, 100);
};

// Fonction pour désactiver le scroll
const disableScroll = () => {
    document.body.style.overflow = 'hidden';
    document.body.style.height = '100%';
};

// Fonction pour réactiver le scroll
const enableScroll = () => {
    document.body.style.overflow = '';
    document.body.style.height = '';
};

// Watchers pour mettre à jour les valeurs locales
watch(() => props.successfulTransactions, (newVal) => {
    localSuccessful.value = newVal;
});

watch(() => props.failedTransactions, (newVal) => {
    localFailed.value = newVal;
});

watch(() => props.percentage, (newVal) => {
    localPercentage.value = newVal;
});

// Cycle de vie du composant
onMounted(() => {
    disableScroll();
    startSimulation();
});

onBeforeUnmount(() => {
    enableScroll();
    if (simulationInterval) {
        clearInterval(simulationInterval);
    }
});

// Exposer des méthodes pour le parent
defineExpose({
    updateStats: (successful: number, failed: number) => {
        localSuccessful.value = successful;
        localFailed.value = failed;
    },
    setPercentage: (percent: number) => {
        localPercentage.value = percent;
    }
});
</script>

<style scoped>
/* Styles pour les animations */
.transition-all {
    transition-property: all;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 300ms;
}

/* Animation de pulsation pour le pourcentage */
@keyframes pulse {

    0%,
    100% {
        opacity: 1;
    }

    50% {
        opacity: 0.8;
    }
}

.animate-pulse {
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
</style>