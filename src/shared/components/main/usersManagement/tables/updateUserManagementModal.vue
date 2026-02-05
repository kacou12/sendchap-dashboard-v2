<template>
  <CommonModal backgroud-color="bg-white" v-model:open="open" :showDivider="false">
    <template #trigger>
      <CommonButton type="outline" title="Modifier le profil"></CommonButton>
    </template>

    <template #title>
      <span>Modification du profil d'utilisateur </span>
    </template>
    <template #content>
      <div class="space-y-3">
        <!-- First section  -->
        <section class="space-y-2">
          <p class="text-sm text-neutral-20">First name</p>
          <div class="flex gap-3 w-full relative">
            <Input
              v-model="userData.firstname"
              type="firstNmae"
              id="firstName"
              placeholder="First name"
              class=""
            />
          </div>
        </section>

        <section class="space-y-2">
          <p class="text-sm text-neutral-20">last name</p>
          <div class="flex gap-3 w-full relative">
            <Input
              v-model="userData.lastname"
              type="firstNmae"
              id="firstName"
              placeholder="First name"
              class=""
            />
          </div>
        </section>

        <section class="space-y-2">
          <p class="text-sm text-neutral-20">Numero de téléphone</p>
          <div class="flex gap-3 w-full max-w-[712px] relative">
            <Input
              disabled
              v-model="userData.phone"
              class="pl-14"
              id="email"
              placeholder="numero de téléphone"
            />
            <span
              class="absolute start-0 inset-y-0 flex items-center justify-center px-2 border-r text-neutral-30"
            >
              +225
            </span>
          </div>
        </section>

        <section class="space-y-2">
          <p class="text-sm text-neutral-20">Adresse électronique</p>
          <div class="flex gap-3 w-full max-w-[712px] relative">
            <Input
              v-model="userData.email"
              type="email"
              id="email"
              placeholder="email"
              class="w-full pl-9"
            />
            <span class="absolute start-0 inset-y-0 flex items-center justify-center px-2">
              <!-- sms icons -->
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M14.7881 18.131H5.21254C4.10644 18.131 3.04565 17.6916 2.26352 16.9095C1.48139 16.1274 1.04199 15.0666 1.04199 13.9605V6.04554C1.04199 4.93945 1.48139 3.87865 2.26352 3.09652C3.04565 2.3144 4.10644 1.875 5.21254 1.875H14.7881C15.8942 1.875 16.955 2.3144 17.7371 3.09652C18.5193 3.87865 18.9587 4.93945 18.9587 6.04554V13.9521C18.9597 14.5005 18.8527 15.0437 18.6436 15.5507C18.4345 16.0576 18.1275 16.5184 17.7401 16.9065C17.3527 17.2947 16.8926 17.6026 16.386 17.8127C15.8795 18.0229 15.3365 18.131 14.7881 18.131ZM5.21254 3.11782C4.43606 3.11782 3.69138 3.42628 3.14232 3.97533C2.59327 4.52439 2.28481 5.26906 2.28481 6.04554V13.9521C2.28481 14.7286 2.59327 15.4733 3.14232 16.0223C3.69138 16.5714 4.43606 16.8798 5.21254 16.8798H14.7881C15.5646 16.8798 16.3093 16.5714 16.8583 16.0223C17.4074 15.4733 17.7158 14.7286 17.7158 13.9521V6.04554C17.7158 5.26906 17.4074 4.52439 16.8583 3.97533C16.3093 3.42628 15.5646 3.11782 14.7881 3.11782H5.21254ZM11.827 9.74065L14.5712 7.41348C14.6951 7.30407 14.772 7.15113 14.786 6.98645C14.8 6.82178 14.75 6.65805 14.6463 6.52933C14.5369 6.40484 14.3831 6.32814 14.2178 6.31567C14.0526 6.30319 13.889 6.35594 13.7622 6.4626L11.0179 8.78976C10.7307 9.03152 10.3674 9.16408 9.99198 9.16408C9.61658 9.16408 9.25323 9.03152 8.96603 8.78976L6.14674 6.45426C6.01954 6.34365 5.85361 6.2881 5.68545 6.29983C5.51729 6.31156 5.36068 6.38961 5.25007 6.51682C5.13946 6.64402 5.08391 6.80995 5.09564 6.97811C5.10738 7.14626 5.18543 7.30287 5.31263 7.41348L8.16528 9.75733C8.67571 10.1932 9.32492 10.4327 9.99615 10.4327C10.6674 10.4327 11.3166 10.1932 11.827 9.75733V9.74065Z"
                  fill="#999999"
                />
              </svg>
            </span>
          </div>
        </section>

        <section class="space-y-2">
          <p class="text-sm text-neutral-20">Date de naissance</p>
          <div class="flex w-full relative">
            <CommonDatePicker name="birthdate" v-model="birthDateModel"></CommonDatePicker>
          </div>
        </section>

        <section class="space-y-2">
          <p class="text-sm text-neutral-20">Status du compte</p>
          <div class="flex gap-3 w-full relative">
            <CommonSwitch v-model="userData.active"></CommonSwitch>
          </div>
        </section>
      </div>
    </template>

    <template #footer>
      <div
        class="flex gap-2 px-6 py-5 w-full"
        v-if="hasActionPermission({ v1_object: UserRouteApi.getOneName, v2_action: 'PUT' })"
      >
        <Button
          class="flex-1 text-sm rounded-lg font-medium"
          variant="outline"
          @click="open = false"
        >
          Annuler
        </Button>
        <Button
          @click="updateUserHandler"
          class="flex-1 text-sm rounded-lg bg-primary font-normal"
          variant="default"
        >
          Valider
        </Button>
      </div>
    </template>
  </CommonModal>
</template>
<script setup lang="ts">
import CommonButton from '@/components/buttons/commonButton.vue'
import CommonModal from '@/shared/components/common/commonModal.vue'
import { Button } from '@/shared/components/ui/button'
import { useUpdateSettingsMutation } from '@/composables/queries/useSettingsQueries'
import type {
  SettingsRequest,
  SettingsResponse,
  SettingsUpdatePayload,
} from '@/services/settings/settings-type'
import { nextTick, onBeforeMount, ref } from 'vue'
import { useToast } from 'vue-toastification'
import { type DateValue } from '@internationalized/date'
import CommonSwitch from '@/shared/components/common/commonSwitch.vue'
import CommonDatePicker from '@/shared/components/common/commonDatePicker.vue'
import type { UserVerificationResponse } from '@/services/user-verification/user-verification.type'
import { convertDateToDateValue } from '@/shared/lib/utils'
import { useUpdateUserMutation } from '@/composables/queries/useUserQueries'
import Input from '@/shared/components/ui/input/Input.vue'
import { UserRouteApi } from '@/services/users/user-constants'
import { useAuthStore } from '@/features/auth/stores/useAuthStore'

const open = ref(false)
const toast = useToast()

const { hasActionPermission } = useAuthStore()

const { userVerfication } = defineProps<{
  userVerfication: UserVerificationResponse
}>()
const { mutateAsync: updateUser } = useUpdateUserMutation(userVerfication.user?.id!)

const userData = ref({
  email: userVerfication.user?.email,
  firstname: userVerfication.user?.firstname,
  lastname: userVerfication.user?.lastname,
  birthdate: userVerfication.user?.birthdate,
  phone: userVerfication.user?.phone,
  active: userVerfication.user?.active,
})

const [birthDateModel, birthDateModifiers] = defineModel<DateValue | undefined>(' birthDate', {
  set(value) {
    userData.value.birthdate = `${value?.year}-${value?.month != null && value?.month < 10 ? `0${value?.month}` : value?.month}-${value?.day != null && value?.day < 10 ? `0${value?.day}` : value?.day}`
    return value
  },
  get(v) {
    if (v === undefined) {
      const defaultDate = convertDateToDateValue(userData.value.birthdate!)
      return defaultDate
    }
    return v
  },
  default: undefined,
})

const updateUserHandler = async () => {
  await updateUser({
    firstname: userData.value.firstname,
    lastname: userData.value.lastname,
    email: userData.value.email,
    active: userData.value.active,
    birthdate: userData.value.birthdate,
  })

  toast.success("Les informations de l'utilisateur ont bien été modifiées")
}
</script>
