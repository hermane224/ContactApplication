<template>
<header class="bg-white dark:bg-gray-900">
  <div class="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
    <div class="flex h-16 items-center justify-between">
      <div class="md:flex md:items-center md:gap-12">
        <a class="block text-teal-600 dark:text-teal-600" href="#">
          <span class="sr-only">Home</span>
        </a>
      </div>

      <div class="flex items-center gap-4">
        <div v-if="store.isAuth" class="flex items-center gap-4">
          <span class="text-gray-800 dark:text-white">Hello, {{ userName }}</span>
          <button @click="store.Logout()" class="bg-red-500 px-3 py-1 text-white rounded">Logout</button>
        </div>
        <div v-else class="sm:flex sm:gap-4">
          <RouterLink to="/login" class="rounded-md bg-teal-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm dark:hover:bg-teal-500">
            Login
          </RouterLink>
          <RouterLink to="/inscription" class="rounded-md bg-gray-100 px-5 py-2.5 text-sm font-medium text-teal-600 dark:bg-gray-800 dark:text-white dark:hover:text-white/75">
            Register
          </RouterLink>
        </div>
      </div>
    </div>
  </div>
</header>
</template>

<script setup>
import { useApi } from '@/stores/storeApi';
import { RouterLink } from 'vue-router';
import {  computed, onMounted } from 'vue';
import Cookies from 'js-cookie';

const store = useApi();

const userName = computed(() => {
  return store.isAuth ? Cookies.get('user_name') : '';
});

// Vérifier si l’utilisateur est déjà connecté
onMounted(() => {
  const token = Cookies.get('user_token');
  if (token) store.isAuth = true;
});
</script>
