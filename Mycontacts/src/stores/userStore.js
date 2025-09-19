
import { defineStore } from 'pinia'
import { ref } from 'vue'
import Cookies from 'js-cookie'

export const useUserStore = defineStore('user', () => {
  const name = ref(Cookies.get('user_name') || '')

  function setUser(userName) {
    name.value = userName
    Cookies.set('user_name', userName, { expires: 1 })
  }

  function logout() {
    name.value = ''
    Cookies.remove('user_name')
    Cookies.remove('user_token')
  }

  return { name, setUser, logout }
})
