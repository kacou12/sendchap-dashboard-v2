<template>
    <div class="bg-white rounded-lg shadow p-4 h-64 animate-pulse">
        <div class="flex justify-between items-center mb-4">
            <!-- Skeleton pour le titre -->
            <div class="h-5 bg-gray-200 rounded w-1/2"></div>
            <!-- Skeleton pour le badge -->
            <div class="h-6 w-6 bg-gray-200 rounded-full"></div>
        </div>

        <!-- Skeleton pour le contenu -->
        <div class="space-y-3">
            <div class="h-4 bg-gray-200 rounded w-3/4"></div>
            <div class="h-4 bg-gray-200 rounded w-full"></div>
            <div class="h-4 bg-gray-200 rounded w-5/6"></div>
        </div>

        <!-- Skeleton pour l'image ou contenu principal -->
        <div class="h-24 bg-gray-200 rounded my-4"></div>

        <!-- Skeleton pour les actions -->
        <div class="flex justify-end space-x-2 mt-4">
            <div class="h-8 w-16 bg-gray-200 rounded"></div>
            <div class="h-8 w-16 bg-gray-200 rounded"></div>
        </div>
    </div>
</template>

<script setup lang="ts">
// Pas besoin de logique supplémentaire
</script>