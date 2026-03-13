<template>
  <div class="mt-4 space-y-5">
    <!-- Change password -->
    <section class="cardContainer">
      <h2 class="text-base font-semibold text-gray-900">Mot de passe</h2>
      <p class="text-sm text-muted-foreground mt-0.5">Modifier votre mot de passe</p>

      <div class="h-px bg-neutral-70 my-5"></div>

      <div class="space-y-4 max-w-lg">
        <!-- Current password -->
        <div class="space-y-1.5">
          <label class="text-sm font-medium text-gray-700">Mot de passe actuel</label>
          <div class="relative">
            <Input
              v-model="passwordForm.current_password"
              :type="showCurrent ? 'text' : 'password'"
              placeholder=""
              class="pr-10"
            />
            <button
              type="button"
              class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              @click="showCurrent = !showCurrent"
            >
              <Eye v-if="!showCurrent" class="w-4 h-4" />
              <EyeOff v-else class="w-4 h-4" />
            </button>
          </div>
        </div>

        <!-- New password -->
        <div class="space-y-1.5">
          <label class="text-sm font-medium text-gray-700">Nouveau mot de passe</label>
          <Input
            v-model="passwordForm.new_password"
            :type="showNew ? 'text' : 'password'"
            placeholder=""
          />
        </div>

        <!-- Confirm password -->
        <div class="space-y-1.5">
          <label class="text-sm font-medium text-gray-700">Confirmer le mot de passe</label>
          <Input
            v-model="passwordForm.confirm_password"
            :type="showNew ? 'text' : 'password'"
            placeholder=""
          />
        </div>
      </div>

      <div class="flex justify-end mt-6">
        <button
          class="px-5 py-2.5 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
          @click="changePassword"
        >
          Modifier le mot de passe
        </button>
      </div>
    </section>

    <!-- Security options -->
    <section class="cardContainer">
      <h2 class="text-base font-semibold text-gray-900">Options de securite</h2>

      <div class="h-px bg-neutral-70 my-5"></div>

      <div class="space-y-0 divide-y divide-gray-100">
        <!-- 2FA -->
        <div class="flex items-center justify-between py-4">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-full border border-primary/30 flex items-center justify-center">
              <ShieldCheck class="w-4 h-4 text-primary" />
            </div>
            <div>
              <p class="text-sm font-medium text-gray-900">Authentification a deux facteurs</p>
              <p class="text-xs text-muted-foreground">Securisez votre compte avec un code SMS</p>
            </div>
          </div>
          <Switch v-model:checked="security.two_factor_enabled" />
        </div>

        <!-- Session expiry -->
        <div class="flex items-center justify-between py-4">
          <div>
            <p class="text-sm font-medium text-gray-900">Expiration de session</p>
            <p class="text-xs text-muted-foreground">Deconnexion automatique apres inactivite</p>
          </div>
          <CommonSelect
            v-model="security.session_expiry"
            title="30 min"
            border-color="border-neutral-60"
            :elements="SESSION_EXPIRY_OPTIONS"
          />
        </div>

        <!-- IP restriction -->
        <div class="flex items-center justify-between py-4">
          <div>
            <p class="text-sm font-medium text-gray-900">Restriction IP</p>
            <p class="text-xs text-muted-foreground">Limiter l'acces a des adresses IP specifiques</p>
          </div>
          <Switch v-model:checked="security.ip_restriction_enabled" />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { Eye, EyeOff, ShieldCheck } from 'lucide-vue-next'
import { Input } from '@/shared/components/ui/input'
import { Switch } from '@/shared/components/ui/switch'
import CommonSelect from '@/shared/components/common/commonSelect.vue'
import {
  SETTINGS_SECURITY_MOCK,
  SESSION_EXPIRY_OPTIONS,
} from '../../services/settings-uemoa-constants'

const showCurrent = ref(false)
const showNew = ref(false)

const passwordForm = reactive({
  current_password: '',
  new_password: '',
  confirm_password: '',
})

const security = reactive({ ...SETTINGS_SECURITY_MOCK })

function changePassword() {
  // TODO: call update password API
  console.log('Change password', passwordForm)
}
</script>
