<template>
  <article class="space-y-5 font-medium text-sm my-8">
    <section
      class="md:flex md:justify-end"
      v-if="hasActionPermission({ v1_object: UserRouteApi.getOneName, v2_action: 'PUT' })"
    >
      <div class="flex gap-4">
        <AddUserToAdminModal v-if="user.role?.name == 'user'" :user="user"></AddUserToAdminModal>
        <CommonButton @action="() => updateUserHandler()" title="Enregistrer les modifications">
        </CommonButton>
      </div>
    </section>

    <section class="flex flex-col md:flex-row">
      <div class="md:w-[30%]">
        <p class="flex-1 text-neutral-20">Photo de profil</p>
      </div>
      <!-- <p class="flex-1 text-neutral-40">Photo de profil</p> -->

      <div class="w-full max-w-[712px]">
        <!-- <div class="w-[72px] h-[72px]  rounded-full bg-cover"> -->

        <img class="w-[72px] h-[72px] rounded-full bg-cover" :src="avatarImg" alt="" />
        <!-- </div> -->
        <!-- <div class="w-[72px] h-[72px]  rounded-full bg-cover"
                    :class="`bg-[url('/src/assets/images/avatar/${user.avatar.split('.')[0]}.png')]`">
                </div> -->
      </div>
    </section>

    <section class="flex flex-col md:flex-row">
      <div class="md:w-[30%]">
        <p class="flex-1 text-neutral-20">Nom</p>
      </div>
      <div class="flex gap-3 w-full max-w-[712px]">
        <Input
          v-model="userData.firstname"
          type="firstNmae"
          id="firstName"
          placeholder="First name"
          class=""
        />
        <Input
          v-model="userData.lastname"
          type="lastName"
          id="lastName"
          placeholder="Last name"
          class=""
        />
      </div>
    </section>

    <section class="flex flex-col md:flex-row">
      <div class="md:w-[30%]">
        <p class="flex-1 text-neutral-20">Authentification</p>
      </div>
      <div class="flex gap-3 w-full max-w-[712px] relative">
        <Input
          disabled
          v-model="user.phone"
          class="pl-14"
          id="phone"
          placeholder="numero de téléphone"
        />
        <span
          class="absolute start-0 inset-y-0 flex items-center justify-center px-2 border-r text-neutral-30"
        >
          +225
        </span>
      </div>
    </section>
    <section class="flex flex-col md:flex-row">
      <div class="md:w-[30%]">
        <p class="flex-1 text-neutral-20">Adresse électronique</p>
      </div>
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
    <section class="flex flex-col md:flex-row">
      <div class="md:w-[30%]">
        <p class="flex-1 text-neutral-20">Date de naissance</p>
      </div>
      <div class="flex w-full max-w-[712px] relative">
        <!-- <Input type="text" id="email" v-model="userData.birthdate" placeholder="date de naissance"
                    class="w-full pl-9" />
                <span class="absolute start-0 inset-y-0 flex items-center justify-center px-2">
            
                    <Calendar stroke-width="1" color="#999999" class="w-5 h-5"></Calendar>

                </span> -->
        <CommonDatePicker name="birthdate" v-model="birthDateModel"></CommonDatePicker>
      </div>
    </section>
    <section class="flex flex-col md:flex-row">
      <div class="md:w-[30%]">
        <p class="flex-1 text-neutral-20">Statut du compte</p>
      </div>
      <div class="flex gap-3 w-full max-w-[712px]">
        <CommonSwitch v-model="userData.active"></CommonSwitch>
      </div>
    </section>

    <div class="h-[1px] bg-neutral-70 my-5"></div>
    <section class="flex flex-col md:flex-row">
      <div class="md:w-[30%]">
        <p class="flex-1 text-neutral-20">Certification de compte</p>
      </div>
      <div class="flex gap-3 w-full max-w-[712px]">
        <UserCertificationAccount :user="user"></UserCertificationAccount>
      </div>
    </section>
  </article>
</template>

<script setup lang="ts">
import Input from '@/shared/components/ui/input/Input.vue'
import type { FullUserResponse, UserResponse } from '@/services/users/user-type'
import { Calendar } from 'lucide-vue-next'
import { computed, onMounted, ref, type PropType } from 'vue'
import UserCertificationAccount from '../userCertificationAccount.vue'
import { useUpdateUserMutation } from '@/composables/queries/useUserQueries'
import { useToast } from 'vue-toastification'
import CommonButton from '@/components/buttons/commonButton.vue'
import AdminConfirmModal from '../../administration/tables/adminConfirmModal.vue'
import CustomCommonSwitch from '@/components/custom-shadcn/customCommonSwitch.vue'
import CommonSwitch from '@/shared/components/common/commonSwitch.vue'
import { UserRouteApi } from '@/services/users/user-constants'
import { useAuthStore } from '@/features/auth/stores/useAuthStore'
import { type DateValue } from '@internationalized/date'
import CommonDatePicker from '@/shared/components/common/commonDatePicker.vue'
import { convertDateToDateValue } from '@/shared/lib/utils'
import CommonModal from '@/shared/components/common/commonModal.vue'
import AddUserToAdminModal from '@/components/modals/AddUserToAdminModal.vue'

const { hasActionPermission } = useAuthStore()

// const birthDateValue = ref<DateValue>(new Date())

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

const { user } = defineProps({
  user: {
    type: Object as PropType<FullUserResponse>,
    required: true,
  },
})
const toast = useToast()

const { mutateAsync: updateUser } = useUpdateUserMutation(user.id)

const userData = ref({ ...user })

const avatarImg = new URL(
  `/src/assets/images/avatar/${user.avatar.split('.')[0]}.png`,
  import.meta.url,
).href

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
// const defaultImage = computed(() => {
// const updateUserToAdminHandler = async () => {
//     await updateUser({
//         firstname:  userData.value.firstname,
//         lastname: userData.value.lastname,
//         birthdate: userData.value.birthdate,
//         email: userData.value.email,
//         password: "",
//         avatar: "avatar1.svg",
//         verification_status: "unverified",
//         phone: "0100119480",
//         phone_verified: true,
//         email_verified: true,
//         role_id: "e464995c-43fc-416a-987d-067647883b84",
//         country_id: "85f769bd-1688-4ae8-93c1-bfb964af956b",
//         accepted_tos: false,
//         referred_by: null,
//         referral_code: null,
//         withdrawn_amount: 0,
//         reward_amount: 0,
//         is_superuser: false,
//         active: userData.value.active,
//         pin_code: "",
//         has_pin: true,
//         one_signal_subs_id: ""
//     });

//     toast.success("Les informations de l'utilisateur ont bien été modifiées");
// };
// const defaultImage = computed(() => {

//     return new URL(`/src/assets/images/avatar/${userData.value!.avatar.split(".")[0]}.png`, import.meta.url).href;

// });
</script>

<style scoped></style>
