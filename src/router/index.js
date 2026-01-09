import { createRouter, createWebHistory } from 'vue-router'

import Home from '../Home.vue'
import About from '../About.vue'
import CreateAccount from "../CreateAccount.vue"


const routes = [
  { path: '/', component: Home },
  { path: '/about', component: About },
  { path: '/register', component: CreateAccount },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
