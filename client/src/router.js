import { createRouter, createWebHistory } from 'vue-router'

import Home from './views/Home.vue'
import Profile from './views/myprofile/Profile.vue'
import Content from './views/myprofile/Content.vue'
import Favorites from './views/myprofile/Favorites.vue'
import Search from './views/Search.vue'
import SignUp from './views/SignUp.vue'
import LogIn from './views/LogIn.vue'
import Text from './views/Text.vue'
import Recipe from './views/Recipe.vue'
import Split from './views/Split.vue'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/profile', name: 'profile', component: Profile, meta: {showProfileNavBar: true} },
  { path: '/content', name: 'content', component: Content, meta: {showProfileNavBar: true} },
  { path: '/favorites', name: 'favorites', component: Favorites, meta: {showProfileNavBar: true} },
  { path: '/search', name: 'search', component: Search },
  { path: '/signup', name: 'signup', component: SignUp },
  { path: '/login', name: 'login', component: LogIn },
  { path: '/texts/:textId', name: 'text_page', component: Text },
  { path: '/recipes/:recipeId', name: 'recipe_page', component: Recipe },
  { path: '/recommendations/:recipeId-:textId', name: 'split', component: Split }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
