<script lang="ts" setup>
defineProps({
    percentage: {
        type: Number,
        required: true,
        validator: (value: number) => value >= 0 && value <= 100
    }
})
</script>

<template>
    <section class="flex gap-2 items-center">


        <div class="min-w-[100px] bg-neutral-70 rounded-full h-2.5 max-w-[127px    ]">
            <div class="bg-success-500 h-2.5 rounded-full" :style="{ width: `${percentage}%` }"></div>
        </div>
        <span class="text-neutral-20 text-sm font-medium">{{ percentage }}%</span>
    </section>
</template>