<template>
  <div class="isolate bg-white px-6 py-24 sm:py-32 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <h2 class="text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">Add Contact</h2>
    </div>

    <form @submit.prevent="submitForm()" class="mx-auto mt-16 max-w-xl sm:mt-20">
      <div class="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
        <div>
          <label for="firstname" class="block text-sm font-semibold text-gray-900">First Name</label>
          <input v-model="firstname" id="firstname" type="text" required
                 class="block w-full rounded-md bg-white px-3.5 py-2 text-gray-900 focus:outline-indigo-600" />
        </div>

        <div>
          <label for="lastname" class="block text-sm font-semibold text-gray-900">Last Name</label>
          <input v-model="lastname" id="lastname" type="text" required
                 class="block w-full rounded-md bg-white px-3.5 py-2 text-gray-900 focus:outline-indigo-600" />
        </div>

        <div class="sm:col-span-2">
          <label for="phone" class="block text-sm font-semibold text-gray-900">Phone Number</label>
          <input v-model="phone" id="phone" type="text" required
                 class="block w-full rounded-md bg-white px-3.5 py-2 text-gray-900 focus:outline-indigo-600" />
        </div>

        <div class="sm:col-span-2">
          <label for="email" class="block text-sm font-semibold text-gray-900">Email</label>
          <input v-model="email" id="email" type="email" required
                 class="block w-full rounded-md bg-white px-3.5 py-2 text-gray-900 focus:outline-indigo-600" />
        </div>

        <div>
          <label for="gender" class="block text-sm font-semibold text-gray-900">Gender</label>
          <input v-model="gender" id="gender" type="text" required
                 class="block w-full rounded-md bg-white px-3.5 py-2 text-gray-900 focus:outline-indigo-600" />
        </div>
      </div>

      <div class="mt-10">
        <button type="submit"
                class="block w-full rounded-md bg-indigo-600 px-3.5 py-2.5 text-center text-sm font-semibold text-white hover:bg-indigo-500 focus:outline-indigo-600">
          Add Contact
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useApi } from '@/stores/storeApi';
import { useRouter } from 'vue-router';
import Cookies from 'js-cookie';

const store = useApi();
const router = useRouter();


const firstname = ref('');
const lastname = ref('');
const phone = ref('');
const email = ref('');
const gender = ref('');

// Submit
const submitForm = async () => {
  const token = Cookies.get('user_token');
  if (!token) {
    alert('You must be logged in!');
    router.push('/login');
    return;
  }

  try {
    await store.addContact(firstname.value, lastname.value, phone.value, email.value, gender.value);
    alert('Contact added successfully!');
    // Clear form
    firstname.value = '';
    lastname.value = '';
    phone.value = '';
    email.value = '';
    gender.value = '';
    // Redirect to contact listing page
    router.push('/');
  } catch (error) {
    console.error(error);
    alert('Error adding contact');
  }
};
</script>
