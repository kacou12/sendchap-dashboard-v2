<template>
  <div class="mt-4">
    <div class="cardContainer">
      <h2 class="text-base font-semibold text-gray-900">Informations du profil</h2>
      <p class="text-sm text-muted-foreground mt-0.5">Gerez vos informations personnelles</p>

      <div class="h-px bg-neutral-70 my-5"></div>

      <!-- Avatar -->
      <section class="flex items-center gap-4 mb-6">
        <div class="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
          <User class="w-8 h-8 text-primary" />
        </div>
        <button
          class="px-4 py-2 text-sm font-medium border border-input rounded-lg bg-white hover:bg-gray-50 transition-colors"
        >
          Changer la photo
        </button>
      </section>

      <!-- Form -->
      <section class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <!-- Nom complet -->
        <div class="space-y-1.5">
          <label class="text-sm font-medium text-gray-700">Nom complet</label>
          <Input v-model="form.full_name" placeholder="Nom complet" />
        </div>

        <!-- Role (readonly) -->
        <div class="space-y-1.5">
          <label class="text-sm font-medium text-gray-700">Role</label>
          <Input
            :model-value="form.role"
            placeholder="Role"
            disabled
            class="bg-gray-50 cursor-not-allowed"
          />
        </div>

        <!-- Email -->
        <div class="space-y-1.5">
          <label class="text-sm font-medium text-gray-700">Email</label>
          <Input v-model="form.email" type="email" placeholder="Email" />
        </div>

        <!-- Telephone -->
        <div class="space-y-1.5">
          <label class="text-sm font-medium text-gray-700">Telephone</label>
          <Input v-model="form.phone" placeholder="+221 77 000 00 00" />
        </div>
      </section>

      <!-- Save button -->
      <section class="flex justify-end mt-6">
        <button
          class="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
          @click="save"
        >
          <Save class="w-4 h-4" />
          Enregistrer
        </button>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { User, Save } from 'lucide-vue-next'
import { Input } from '@/shared/components/ui/input'
import { SETTINGS_PROFILE_MOCK } from '../../services/settings-uemoa-constants'

const form = reactive({ ...SETTINGS_PROFILE_MOCK })

function save() {
  // TODO: call update profile API
  console.log('Save profile', form)
}
</script>
