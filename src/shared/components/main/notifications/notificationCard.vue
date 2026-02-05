<template>
  <div class="rounded-md shadow px-4 py-5 font-worksans">
    <!-- Cards header -->
    <div class="flex justify-between space-x-2">
      <!-- icons -->
      <div class="p-[7px] rounded-lg shadow-md h-fit">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M19.9244 14.2659C19.0693 12.9797 18.6318 11.461 18.6714 9.91692V9.7616C18.669 8.13334 18.0615 6.5641 16.967 5.35859C15.8725 4.15308 14.369 3.39734 12.7485 3.23811V2.02661C12.7485 1.82064 12.6667 1.6231 12.5211 1.47746C12.3754 1.33182 12.1779 1.25 11.9719 1.25C11.766 1.25 11.5684 1.33182 11.4228 1.47746C11.2771 1.6231 11.1953 1.82064 11.1953 2.02661V3.27953C10.6166 3.3467 10.0491 3.48943 9.5075 3.70407C8.31957 4.19943 7.30862 5.04149 6.60666 6.12029C5.9047 7.19909 5.54436 8.46449 5.5727 9.75125C5.58541 11.3902 5.0658 12.989 4.09197 14.3073L3.3982 15.26C3.06936 15.7008 2.86978 16.2245 2.82183 16.7724C2.77387 17.3203 2.87943 17.8707 3.12668 18.362C3.37393 18.8533 3.7531 19.266 4.22169 19.5539C4.69029 19.8418 5.22981 19.9935 5.77979 19.9921H9.17615V20.3338C9.26789 21.0033 9.599 21.6169 10.1082 22.0611C10.6174 22.5053 11.2703 22.75 11.946 22.75C12.6218 22.75 13.2746 22.5053 13.7839 22.0611C14.2931 21.6169 14.6242 21.0033 14.7159 20.3338V19.9921H18.2055C18.7458 19.9846 19.2742 19.8319 19.7352 19.5501C20.1963 19.2682 20.573 18.8676 20.8261 18.3901C21.0791 17.9126 21.1991 17.3759 21.1734 16.8361C21.1478 16.2964 20.9774 15.7734 20.6803 15.3221L19.9244 14.2659ZM13.1938 20.1578C13.1355 20.4401 12.9816 20.6937 12.7581 20.8758C12.5345 21.0579 12.2551 21.1573 11.9668 21.1573C11.6784 21.1573 11.399 21.0579 11.1754 20.8758C10.9519 20.6937 10.798 20.4401 10.7397 20.1578V19.9921H13.1938V20.1578ZM18.2055 18.4389H5.77979C5.51809 18.4379 5.26174 18.3646 5.03911 18.2271C4.81648 18.0895 4.63625 17.893 4.51835 17.6593C4.40046 17.4257 4.34949 17.164 4.3711 16.9032C4.3927 16.6424 4.48604 16.3926 4.64077 16.1815L5.34489 15.2289C6.52544 13.6213 7.15061 11.6731 7.12591 9.67876C7.11236 8.71793 7.38601 7.77494 7.91177 6.9706C8.43754 6.16627 9.19149 5.53723 10.077 5.16409C10.7358 4.90159 11.4388 4.76801 12.148 4.77061C12.8055 4.76515 13.4576 4.88994 14.0667 5.13779C14.6758 5.38564 15.2297 5.75164 15.6966 6.21468C16.1635 6.67772 16.5341 7.22863 16.787 7.83562C17.0398 8.44262 17.17 9.09368 17.17 9.75125V9.91692C17.1425 11.7554 17.6693 13.5595 18.6818 15.0943L19.3859 16.1298C19.5489 16.3786 19.632 16.6712 19.6241 16.9685C19.631 17.1591 19.5995 17.3492 19.5313 17.5273C19.4632 17.7054 19.3598 17.868 19.2273 18.0052C19.0949 18.1425 18.9362 18.2517 18.7606 18.3262C18.585 18.4007 18.3962 18.439 18.2055 18.4389V18.4389Z"
            fill="#1A1A1A"
          />
        </svg>
      </div>

      <div class="space-y-2">
        <h1 class="font-bold text-sm text-neutral-10">{{ notification.title }}</h1>
        <p class="text-xs text-neutral-20 font-normal">Notification in Push</p>
      </div>

      <div>
        <AdminConfirmModal
          v-if="
            hasActionPermission({
              v1_object: NotificationsRouteApi.default,
              v2_action: 'POST',
            })
          "
          :confirm-handler="toggleNotificationHandler"
          :id="notification.id"
          :default-active="showNotification"
        ></AdminConfirmModal>

        <CustomCommonSwitch
          v-else
          :disabled="true"
          :default-active="showNotification"
        ></CustomCommonSwitch>
      </div>
    </div>
    <!-- Cards main -->
    <div class="space-y-4 my-3">
      <!-- <div class="flex gap-2 items-center">
                <div class="w-2 h-2 bg-red-700 rounded-full">
                </div>
                <p class="text-xs text-neutral-20 font-medium">Planifiée</p>
            </div> -->
      <p class="text-sm text-neutral-10 font-normal">
        {{ notification.message }}
      </p>

      <!-- <p class="text-xs text-neutral-10 font-medium">Envoyée le 25 novembre 2024</p> -->
    </div>

    <div class="my-10"></div>

    <!-- Cards footer -->
    <div class="flex gap-2 w-full">
      <ConfirmModal
        v-if="
          hasActionPermission({
            v1_object: NotificationsRouteApi.getOneName,
            v2_action: 'DELETE',
          })
        "
        confirm-text="Voulez-vous vraiment supprimer cette notification ?"
        :confirm-handler="deleteNotificationActionHandler"
      >
        <CommonButton
          title="Supprimer"
          class="flex-1 border-primary text-primary text-sm rounded-lg font-medium"
          variant="outline"
          @click="open = false"
        >
        </CommonButton>
      </ConfirmModal>

      <!-- <AdminConfirmModal confirm-text="Voulez-vous vraiment supprimer cette notification ?"
                :confirm-handler="deleteNotificationActionHandler" :id="notification.id"
                :default-active="showNotification">
            </AdminConfirmModal> -->

      <UpdateNotificationModal
        v-if="
          hasActionPermission({
            v1_object: NotificationsRouteApi.getOneName,
            v2_action: 'PUT',
          })
        "
        :notification
      ></UpdateNotificationModal>
    </div>
  </div>
</template>

<script setup lang="ts">
import UpdateNotificationModal from '@/components/modals/updateNotificationModal.vue'
import {
  useDeleteNotificationMutation,
  useUpdateNotificationMutation,
} from '@/composables/queries/useNotificationQueries'
import { useCountryStore } from '@/features/countries/stores/useCountryStore'
import type { NotificationResponse } from '@/services/notifications/notification-type'
import { storeToRefs } from 'pinia'
import { ref, type PropType } from 'vue'
import { useToast } from 'vue-toastification'
import AdminConfirmModal from '../administration/tables/adminConfirmModal.vue'
import ConfirmModal from '@/components/modals/confirmModal.vue'
import CommonButton from '@/components/buttons/commonButton.vue'
import { useAuthStore } from '@/features/auth/stores/useAuthStore'
import { NotificationsRouteApi } from '@/services/notifications/notification-constants'
import CustomCommonSwitch from '@/components/custom-shadcn/customCommonSwitch.vue'

const { hasActionPermission } = useAuthStore()

const open = ref(false)
const { notification } = defineProps({
  notification: {
    type: Object as PropType<NotificationResponse>,
    required: true,
  },
})
const showNotification = ref(notification.show_to_users)
const toast = useToast()
const { currentCountry } = storeToRefs(useCountryStore())
const { mutateAsync: updateNotificationHandler } = useUpdateNotificationMutation(notification.id)
const { mutateAsync: deleteNotificationHandler } = useDeleteNotificationMutation(notification.id)

const toggleNotificationHandler = async () => {
  await updateNotificationHandler({ show_to_users: !notification.show_to_users })
  open.value = false
  toast.success('La notification a bien été modifiée')
}

const deleteNotificationActionHandler = async () => {
  await deleteNotificationHandler()
  open.value = false
  toast.success('La notification a bien été supprimée')
}
</script>

<style scoped></style>
