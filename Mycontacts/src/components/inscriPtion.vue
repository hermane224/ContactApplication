<template>
  <section class="bg-gray-50 dark:bg-gray-900">
  <div class="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">

      <div class="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
          <div class="p-6 space-y-4 md:space-y-6 sm:p-8">
              <h1 class="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
                  Create an account
              </h1>
              <form class="space-y-4 md:space-y-6" action="">

              <div>
            <label for="first_name" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              name</label>
            <input type="text" id="first_name" v-model="name"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="John" required />
          </div>
                  <div>
                      <label for="email" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your email</label>
                      <input type="email" name="email" id="email" v-model="email" class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="name@company.com" required="">
                  </div>
                  <div>
                      <label for="password" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Password</label>
                      <input type="password" name="password"  id="password" v-model="password" placeholder="••••••••" class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required="">
                  </div>
                  <div>
                      <label for="password" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Confirm Password</label>
                      <input type="password" name="password" id="password_confirm" v-model="confirm_password" placeholder="••••••••" class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required="">
                  </div>

                  <div class="flex items-start">
                  </div>
                  <button type="submit" @click.prevent="register()" class="w-full text-white bg-blue-600 hover:bg-primary-700 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800">Create an account</button>
                  <p class="text-sm font-light text-gray-500 dark:text-gray-400">
                      Already have an account? <RouterLink to="/login" class="font-medium text-primary-600 hover:underline dark:text-primary-500">Login here</RouterLink>
                  </p>
              </form>
          </div>
      </div>
  </div>
</section>
</template>

<script setup>
import router from "@/router";
import { useApi } from "@/stores/storeApi";
import { ref } from "vue";
import { RouterLink } from "vue-router";
const store = useApi();
// auth refs
const name = ref("");
const email = ref("");
const password = ref("");
const confirm_password = ref("");
const msgMail = ref("");
const msgPassword = ref("");
const msgName = ref("");
const msgConfimr = ref("");
  // if (name.value == "") {
  //   msgName.value = "Name is empty";

  // } else {
  //   msgName.value = ""
  // }
  // if (!email.value) {
  //   msgMail.value = "email field is empty"
  // } else {
  //   msgMail.value = ""
  // }
  // if (password.value.length <= 4) {
  //   msgPassword.value = "Password minimum five characters"
  //  }

  //  if (password.value !=confirm_password.value) {
  //   msgConfimr.value = "Passwords Don't Match"
  //  }

  // else {
  //   msgPassword.value = ""
  //   await store.Register(name.value, email.value,  password.value,confirm_password.value)

  //   if (store.RecTokUser.message) {
  //    msgMail.value = "The email has already been taken.";
  //   }
  //   else{
  //   router.push("/login")
  //   }
  // }

  async function register() {
  let hasError = false;

  if (!name.value) {
    msgName.value = "Name is empty";
    hasError = true;
  } else msgName.value = "";

  if (!email.value) {
    msgMail.value = "Email field is empty";
    hasError = true;
  } else msgMail.value = "";

  if (password.value.length <= 4) {
    msgPassword.value = "Password minimum five characters";
    hasError = true;
  } else msgPassword.value = "";

  if (password.value !== confirm_password.value) {
    msgConfimr.value = "Passwords don't match";
    hasError = true;
  } else msgConfimr.value = "";

  if (hasError) return;

  await store.Register(name.value, email.value, password.value, confirm_password.value);

  if (store.RecTokUser.message) {
    msgMail.value = "The email has already been taken.";
  } else {
    router.push("/login");
  }
}

</script>
