<template>
  <CommonModal
    :handle-submit="onSubmit"
    backgroud-color="bg-white"
    v-model:open="open"
    :showDivider="false"
  >
    <template #trigger>
      <CommonButton
        type="default"
        @action="console.log('wapiti')"
        title="Créer un compte"
      ></CommonButton>
    </template>

    <template #title>
      <span>Création de compte</span>
    </template>
    <template #content class=" ">
      <form @submit.prevent="onSubmit">
        <!-- First section  -->
        <div class="space-y-2">
          <section class="flex gap-2">
            <article class="flex-1">
              <div>
                <p class="flex-1 text-neutral-20">Nom</p>
              </div>
              <div class="flex gap-3 w-full max-w-[512px]">
                <!-- <Input type="firstNmae" id="firstName" v-model="dataState.firstname"
                                    placeholder="First name" class=""  /> -->

                <InputField
                  class="w-full"
                  v-model="dataState.firstname"
                  placeholder="First name"
                  name="firstname"
                />
              </div>
            </article>
            <article class="flex-1">
              <div>
                <p class="flex-1 text-neutral-20">Prenoms</p>
              </div>
              <div class="flex gap-3 w-full max-w-[512px]">
                <!-- <Input type="lastname" id="lastname" v-model="dataState.lastname" placeholder="First name"
                                    class="" /> -->
                <InputField
                  class="w-full"
                  v-model="dataState.lastname"
                  placeholder="Last name"
                  name="lastname"
                />
              </div>
            </article>
          </section>
          <section class="  ">
            <div>
              <p class="flex-1 text-neutral-20">Date de naissance</p>
            </div>
            <div class="">
              <!-- <Input type="firstNmae" id="firstName" v-model="dataState.firstname" placeholder="First name"
                                class=""  />
                            <Input type="lastName" id="lastName" v-model="dataState.lastname" placeholder="Last name"
                                class=""  /> -->
              <CommonDatePicker name="birthdate" v-model="birthDateValue"></CommonDatePicker>
            </div>
          </section>

          <section class=" ">
            <div>
              <p class="flex-1 text-neutral-20">Adresse électronique</p>
            </div>
            <div class="flex gap-3 w-full max-w-[512px] relative">
              <InputField
                type="email"
                name="email"
                v-model="dataState.email"
                placeholder="email"
                class="w-full pl-9"
              />
              <!-- <InputField class="w-full  bg-green-400" v-model="dataState.email" placeholder="Email"
                                name="email" />
    
                            <span class="absolute start-0 inset-y-0 flex items-center justify-center px-2">
    
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M14.7881 18.131H5.21254C4.10644 18.131 3.04565 17.6916 2.26352 16.9095C1.48139 16.1274 1.04199 15.0666 1.04199 13.9605V6.04554C1.04199 4.93945 1.48139 3.87865 2.26352 3.09652C3.04565 2.3144 4.10644 1.875 5.21254 1.875H14.7881C15.8942 1.875 16.955 2.3144 17.7371 3.09652C18.5193 3.87865 18.9587 4.93945 18.9587 6.04554V13.9521C18.9597 14.5005 18.8527 15.0437 18.6436 15.5507C18.4345 16.0576 18.1275 16.5184 17.7401 16.9065C17.3527 17.2947 16.8926 17.6026 16.386 17.8127C15.8795 18.0229 15.3365 18.131 14.7881 18.131ZM5.21254 3.11782C4.43606 3.11782 3.69138 3.42628 3.14232 3.97533C2.59327 4.52439 2.28481 5.26906 2.28481 6.04554V13.9521C2.28481 14.7286 2.59327 15.4733 3.14232 16.0223C3.69138 16.5714 4.43606 16.8798 5.21254 16.8798H14.7881C15.5646 16.8798 16.3093 16.5714 16.8583 16.0223C17.4074 15.4733 17.7158 14.7286 17.7158 13.9521V6.04554C17.7158 5.26906 17.4074 4.52439 16.8583 3.97533C16.3093 3.42628 15.5646 3.11782 14.7881 3.11782H5.21254ZM11.827 9.74065L14.5712 7.41348C14.6951 7.30407 14.772 7.15113 14.786 6.98645C14.8 6.82178 14.75 6.65805 14.6463 6.52933C14.5369 6.40484 14.3831 6.32814 14.2178 6.31567C14.0526 6.30319 13.889 6.35594 13.7622 6.4626L11.0179 8.78976C10.7307 9.03152 10.3674 9.16408 9.99198 9.16408C9.61658 9.16408 9.25323 9.03152 8.96603 8.78976L6.14674 6.45426C6.01954 6.34365 5.85361 6.2881 5.68545 6.29983C5.51729 6.31156 5.36068 6.38961 5.25007 6.51682C5.13946 6.64402 5.08391 6.80995 5.09564 6.97811C5.10738 7.14626 5.18543 7.30287 5.31263 7.41348L8.16528 9.75733C8.67571 10.1932 9.32492 10.4327 9.99615 10.4327C10.6674 10.4327 11.3166 10.1932 11.827 9.75733V9.74065Z"
                                        fill="#999999" />
                                </svg>
    
                            </span> -->
              <!-- <CustomEmailInputField></CustomEmailInputField> -->
            </div>
          </section>

          <section class=" ">
            <div>
              <p class="flex-1 text-neutral-20">Role</p>
            </div>
            <!-- <div class="flex gap-3 w-full max-w-[512px] relative">
                        <Input type="email" id="email" placeholder="email" class="pl-14"  />
                        <span
                            class="absolute start-0 inset-y-0 flex items-center justify-center px-2 border-r text-neutral-30">
                            +225
                        </span>
                    </div> -->
            <div class="w-full max-w-[512px]">
              <!-- <CommonSelect v-model="dataState.role_id" border-color="border-neutral-60"
                                default-width="w-full" class="w-full" title="Role"
                                :elements="selectedOptions.map((role: RoleResponse) => ({ name: role.name, value: role.id }))">
                            </CommonSelect> -->
              <SelectField
                name="role_id"
                v-model="dataState.role_id"
                border-color="border-neutral-60"
                default-width="w-full"
                class="w-full"
                title="Role"
                :elements="
                  selectedOptions.map((role: RoleResponse) => ({ name: role.name, value: role.id }))
                "
              >
              </SelectField>

              <!-- <CommonMultiselect v-model="selectedOptions" :options="options" placeholder="Choix des roles"
                                :animation="0.5" :max-count="2" variant="default">
                            </CommonMultiselect> -->
            </div>
          </section>

          <section class=" ">
            <div>
              <p class="flex-1 text-neutral-20">Authentification</p>
            </div>
            <div class="flex gap-3 w-full max-w-[512px] relative">
              <!-- <Input class="pl-14" id="email" v-model="dataState.phone"
                                placeholder="numéro de téléphone" /> -->
              <InputField
                class="pl-14"
                v-model="dataState.phone"
                placeholder="numéro de téléphone"
                name="phone"
              />

              <!-- <span
                                class="absolute start-0 inset-y-0 flex items-center justify-center px-2 border-r text-neutral-30">
                                +225
                            </span> -->
            </div>
          </section>
        </div>
      </form>
    </template>

    <template #footer>
      <div class="flex gap-2 px-6 py-5 w-full">
        <Button
          class="flex-1 py-[22px] text-sm rounded-lg font-medium"
          variant="outline"
          @click="open = false"
        >
          Annuler
        </Button>
        <Button
          type="submit"
          class="flex-1 py-[22px] text-sm rounded-lg bg-primary font-normal"
          variant="default"
        >
          Créer maintenant
        </Button>
      </div>
    </template>
  </CommonModal>
</template>
<script setup lang="ts">
import CommonButton from '@/shared/components/buttons/commonButton.vue'
import CommonModal from '@/shared/components/common/commonModal.vue'
import { Button } from '@/shared/components/ui/button'
import { fetchRoles } from '@/features/admins/services/admins-service'
import type { AdminRequest, RoleResponse } from '@/features/admins/services/admins-type'
import { type DateValue } from '@internationalized/date'
import { onBeforeMount, ref } from 'vue'
import CommonDatePicker from '@/shared/components/common/commonDatePicker.vue'
import { useLoaderStore } from '@/shared/stores/useLoaderStore'
import { useCreateAdminMutation } from '@/features/admins/composables/useAdminsQueries'
import { useQueryClient } from '@tanstack/vue-query'
import { useToast } from 'vue-toastification'
import { useCountryStore } from '@/features/countries/stores/useCountryStore'
import { storeToRefs } from 'pinia'

import { toTypedSchema } from '@vee-validate/zod'
import { useForm } from 'vee-validate'
import { adminsSchema } from '@/features/admins/services/admins-schema'
import InputField from '@/shared/components/vee-validate/InputField.vue'
import SelectField from '@/shared/components/vee-validate/selectField.vue'

const selectedOptions = ref<RoleResponse[]>([])
const toast = useToast()

const { startLoading, stopLoading, startLoadingSkeleton } = useLoaderStore()
const { mutateAsync: createAdminAsync } = useCreateAdminMutation()
const { currentCountry } = storeToRefs(useCountryStore())

onBeforeMount(async () => {
  const rolesResults = await fetchRoles(1)
  selectedOptions.value = rolesResults!.items
})

const open = ref(false)

const birthDateValue = ref<DateValue>()

const addNewAdmin = async () => {
  const payload: AdminRequest = {
    // birthdate: `${birthDateValue.value!.year}/${birthDateValue.value!.month < 10 ? `0${birthDateValue.value!.month}` : birthDateValue.value!.month}/${birthDateValue.value!.day < 10 ? `0${birthDateValue.value!.day}` : birthDateValue.value!.day}`,
    birthdate: `${birthDateValue.value!.day < 10 ? `0${birthDateValue.value!.day}` : birthDateValue.value!.day}/${birthDateValue.value!.month < 10 ? `0${birthDateValue.value!.month}` : birthDateValue.value!.month}/${birthDateValue.value!.year}`,
    firstname: dataState.value.firstname,
    lastname: dataState.value.lastname,
    role_id: dataState.value.role_id,
    email: dataState.value.email,
    phone: dataState.value.phone,
    country_id: currentCountry.value!.id,
  } // dataState.email,
  // createAdmin(payload);

  try {
    startLoadingSkeleton()

    await createAdminAsync(payload)
    open.value = false
    dataState.value = {
      firstname: '',
      lastname: '',
      role_id: '',
      email: '',
      phone: '',
    }
    birthDateValue.value = undefined
    toast.success('Admin created successfully')
  } catch (err) {
  } finally {
  }
}

const dataState = ref({
  firstname: '',
  lastname: '',
  role_id: '',
  email: '',
  phone: '',
})

const { handleSubmit, resetForm } = useForm({
  validationSchema: toTypedSchema(adminsSchema),
})

const onSubmit = handleSubmit(() => {
  addNewAdmin()
})
</script>
