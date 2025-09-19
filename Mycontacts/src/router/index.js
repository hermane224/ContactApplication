import { createRouter, createWebHistory } from 'vue-router'
import inscriPtion from '@/components/inscriPtion.vue'
import lognIn from '@/components/lognIn.vue'
import ajouterContacte from '@/components/ajouterContacte.vue'
import TheWelcome from '@/components/TheWelcome.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'thewelcome',
      component: TheWelcome,
    },
    {
      path: '/inscription',
      name: 'home',
      component: inscriPtion,
    },
    {
      path: '/login',
      name: 'login',
      component: lognIn,
    },
    {
      path: '/ajoutercontacte',
      name: 'contact',
      component: ajouterContacte,
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
    },

  ],
})

export default router
