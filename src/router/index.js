import { createRouter, createWebHistory } from 'vue-router'

import Home from '../pages/Home.vue'
import Login from '../pages/Login.vue'
import Items from '../pages/Items.vue'
import About from '../pages/About.vue'
import CreateAccount from "../pages/CreateAccount.vue"
import IndividualItem from '../pages/IndividualItem.vue'
import NotFound from "../pages/notFound.vue"


const routes = [
  { path: '/', component: Home },
  { path: '/login', component: Login },
  { path: '/items', component: Items },
  { path: '/about', component: About },
  { path: '/register', component: CreateAccount },
  { path: '/item/:id', component: IndividualItem },
  { path: '/:pathMatch(.*)*', component: NotFound }
]


const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
