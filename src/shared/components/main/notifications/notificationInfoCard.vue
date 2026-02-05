<template>
    <!-- paused
    hover:running -->

    <!-- animate-fade animate-once animate-ease-in -->
    <div class="
        rounded-xl shadow border-[1px] border-r-neutral-70 p-4 h-[122px] flex flex-col justify-between space-y-5">
        <h1 class="font-medium text-sm xl:text-[16px]">{{ title }}</h1>
        <p class="font-merriweather font-bold text-xl xl:text-[32px]">{{ value }}</p>
    </div>
</template>

<script setup lang="ts">
defineProps({
    title: {
        type: String,
        required: true
    },
    value: {
        type: Number,
        required: true
    }
})

</script>

<style scoped></style>