<template>
  <div class="bg-gray-100 min-h-screen">
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold text-center mb-8">Contact Listing</h1>

      <!-- Search & Add -->
      <div class="flex flex-col md:flex-row justify-between items-center mb-6">
        <input
          type="text"
          placeholder="Search users..."
          class="w-full md:w-1/3 px-4 py-2 rounded-md border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <RouterLink to="/ajoutercontacte">
          <button
            class="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition duration-300"
          >
            Add New User
          </button>
        </RouterLink>
      </div>
<!-- {{ store }} -->
      <!-- Table -->
      <div class="overflow-x-auto bg-white rounded-lg shadow">
        <table class="w-full table-auto">
          <thead>
            <tr class="bg-gray-200 text-gray-600 uppercase text-sm leading-normal">
              <th class="py-3 px-6 text-left">Name</th>
              <th class="py-3 px-6 text-left">Telephone</th>
              <th class="py-3 px-6 text-left">Email</th>
              <th class="py-3 px-6 text-left">Gender</th>
            </tr>
            <!-- {{ store.contacts.data.email}} -->
          </thead>
          <tbody class="text-gray-600 text-sm">
            <tr
              v-for="contact in store.contacts"
              :key="contact._id"
              class="border-b border-gray-200 hover:bg-gray-100"
            >
            <!-- {{ contact.firstname}} -->
              <td class="py-3 px-6 text-left">
                {{ contact.firstname}} {{ contact.lastname }}
              </td>
              <td class="py-3 px-6 text-left">{{ contact.phone }}</td>
              <td class="py-3 px-6 text-left">{{ contact.email }}</td>
              <td class="py-3 px-6 text-left">{{ contact.gender }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <!-- <a href="#" class="text-indigo-600 hover:text-indigo-900 mr-3">Edit</a> -->
                <button  @click="contactDelette(contact._id)" class="text-red-600 hover:text-red-900">Delete</button>
              </td>
            </tr>
            <!-- <tr v-if="store.contacts.length === 0">
              <td colspan="4" class="text-center py-4 text-gray-400">
                No contacts found
              </td>
            </tr> -->
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useApi } from '@/stores/storeApi';
import { RouterLink } from 'vue-router';

const store = useApi();

onMounted(() => {
  store.fetchContacts();
});


const contactDelette = async (id)=>{

  await store.deleteContact(id)
};
</script>
