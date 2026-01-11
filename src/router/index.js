import { createRouter, createWebHistory } from 'vue-router'

import Home from '../pages/Home.vue'
import Login from '../pages/Login.vue'
//import singleItem from '../pages/singleItem.vue'
import About from '../pages/About.vue'
import CreateAccount from "../pages/CreateAccount.vue"


const routes = [
  { path: '/', component: Home },
  { path: '/login', component: Login },
 // { path: '/item:id', component: singleItem },
  { path: '/about', component: About },
  { path: '/register', component: CreateAccount },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
