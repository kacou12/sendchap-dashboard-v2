<template>
    <!-- DEBUT Contenu de la Vérification des utilisateurs -->
    <div class="mt-6">


        <!-- Cartes du haut -->
        <div class="grid md:grid-cols-10  gap-4 mb-6">


            <CommonCard class="md:col-span-3 " :data="[]"></commoncard>

            <CommonCard class="md:col-span-3 " :data="[]"></commoncard>

            <!-- <segmentation-verification-card class="md:col-span-4 col-span-1"
                :data="filteredData"></segmentation-verification-card> -->

        </div>

        <!-- Filters-->
        <div class="flex md:flex-row flex-col md:justify-between my-5">
            <div class="flex md:flex-row flex-col gap-3 flex-1 ">
                <user-verification-dates-filter></user-verification-dates-filter>
                <users-verification-status-select></users-verification-status-select>
                <users-verification-document-select></users-verification-document-select>
            </div>


            <!--  -->
            <div class=" w-full flex justify-end flex-1">
                <SearchBar class="w-full xl:w-[60%]"></SearchBar>
            </div>

        </div>

        <!-- Cartes du bas -->
        <!-- <commonDataTable :total="usersData.length" :columns="usersManagementVerificationsColumn" :data="data"
            @prev-page="prevPage" @next-page="nextPage">
        </commonDataTable> -->

    </div>
</template>

<script setup lang="ts">

import CommonCard from '@/shared/components/common/commonCard.vue';
import userVerificationDatesFilter from "../date/UserVerificationDatesFilter.vue";
import SearchBar from "../SearchBar.vue";
import usersVerificationDocumentSelect from "../selects/UsersVerificationDocumentSelect.vue";
import usersVerificationStatusSelect from "../selects/UsersVerificationStatusSelect.vue";



</script>