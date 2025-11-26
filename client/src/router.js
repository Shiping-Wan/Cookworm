import { createRouter, createWebHistory } from 'vue-router'

import Home from './views/Home.vue'
import NavBar from './components/NavBar.vue'
import SignUp from './views/SignUp.vue'
import LogIn from './views/LogIn.vue'
import Profile from './views/Profile.vue'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/', name: 'navbar', component: NavBar },
  { path: '/', name: 'signup', component: SignUp },
  { path: '/', name: 'login', component: LogIn },
  { path: '/', name: 'profile', component: Profile }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
