import { createRouter, createWebHistory } from 'vue-router'

import Home from './views/Home.vue'
import Profile from './views/Profile.vue'
import Search from './views/Search.vue'
import SignUp from './views/SignUp.vue'
import LogIn from './views/LogIn.vue'
import Text from './views/Text.vue'
import Recipe from './views/Recipe.vue'
import Split from './views/Split.vue'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/profile', name: 'profile', component: Profile },
  { path: '/search', name: 'search', component: Search },
  { path: '/signup', name: 'signup', component: SignUp },
  { path: '/login', name: 'login', component: LogIn },
  { path: '/texts/:textId', name: 'text_content', component: Text },
  { path: '/recipes/:recipeId', name: 'recipe_content', component: Recipe },
  { path: '/recommendations/:recipeId-:textId', name: 'split', component: Split }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
