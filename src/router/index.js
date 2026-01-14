import { createRouter, createWebHistory } from 'vue-router'

import Home from '../pages/Home.vue'
import Login from '../pages/Login.vue'
import User from "../pages/User.vue";
import Items from '../pages/AddItems.vue'
import About from '../pages/About.vue'
import CreateAccount from "../pages/CreateAccount.vue"
import Welcome from "../pages/Welcome.vue";
import SingleItem from '../pages/SingleItem.vue'
import NotFound from "../pages/notFound.vue"


const routes = [
  { path: '/', component: Home },
  { path: '/login', component: Login },
  { path: "/users/:user_id", name: "User", component: User},
  { path: '/items', component: Items },
  { path: '/about', component: About },
  { path: '/register', component: CreateAccount },
  { path: "/welcome", component: Welcome },
  { path: "/item/:item_id", component: SingleItem},
  { path: '/:pathMatch(.*)*', component: NotFound }
]


const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
