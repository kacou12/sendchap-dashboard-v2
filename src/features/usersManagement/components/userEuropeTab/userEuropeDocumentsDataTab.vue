<template>
  <div class="mt-6 font-worksans cardContainer">
    <div class="rounded-xl">
      <!-- Header -->
      <div class="mb-4">
        <h2 class="text-base font-semibold text-neutral-10">Documents de verification</h2>
        <p class="text-sm text-neutral-40">KYC verifie le {{ formatDate(kycVerifiedDate) }}</p>
      </div>

      <!-- Document list -->
      <div class="space-y-3">
        <div
          v-for="doc in documents"
          :key="doc.id"
          class="flex items-center justify-between bg-[#f0f1f9] border border-primary-80 rounded-lg px-4 py-3.5"
        >
          <div class="flex items-center gap-3">
            <!-- Shield icon -->
            <div class="shrink-0">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 2L4 5.5V11.5C4 16.74 7.41 21.59 12 22.93C16.59 21.59 20 16.74 20 11.5V5.5L12 2Z"
                  stroke="#9CA3AF"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  fill="none"
                />
              </svg>
            </div>

            <!-- Document info -->
            <div>
              <p class="text-sm font-semibold text-neutral-10">{{ doc.name }}</p>
              <p class="text-xs text-neutral-40">Soumis le {{ formatDate(doc.submitted_at) }}</p>
            </div>
          </div>

          <!-- Status badge -->
          <span
            :class="[
              'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium',
              statusStyles[doc.status].bg,
              statusStyles[doc.status].text,
            ]"
          >
            <span :class="['w-1.5 h-1.5 rounded-full', statusStyles[doc.status].dot]"></span>
            {{ statusStyles[doc.status].label }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface KycDocument {
  id: string
  name: string
  submitted_at: string
  status: 'verified' | 'pending' | 'refused'
}

type DocStatus = KycDocument['status']

const statusStyles: Record<DocStatus, { bg: string; text: string; dot: string; label: string }> = {
  verified: {
    bg: 'bg-success-light-3',
    text: 'text-success-dark',
    dot: 'bg-success-dark',
    label: 'Verifié',
  },
  pending: {
    bg: 'bg-warning-light-1',
    text: 'text-warning-dark',
    dot: 'bg-warning-dark',
    label: 'En attente',
  },
  refused: {
    bg: 'bg-error-light-3',
    text: 'text-error-dark',
    dot: 'bg-error-dark',
    label: 'Rejeté',
  },
}

// TODO: Replace with real API data
const kycVerifiedDate = '2024-03-20'

const documents: KycDocument[] = [
  {
    id: '1',
    name: "Carte d'identite",
    submitted_at: '2024-03-18',
    status: 'verified',
  },
  {
    id: '2',
    name: 'Justificatif de domicile',
    submitted_at: '2024-03-18',
    status: 'verified',
  },
  {
    id: '3',
    name: 'RIB bancaire',
    submitted_at: '2024-03-19',
    status: 'verified',
  },
]

const formatDate = (dateStr: string) => {
  return dateStr
}
</script>
