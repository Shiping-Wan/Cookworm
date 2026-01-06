import { createRouter, createWebHistory } from 'vue-router'

import Home from './views/Home.vue'
import ProfileNavBar from './views/ProfileNavBar.vue'
import Search from './views/Search.vue'
import SignUp from './views/SignUp.vue'
import LogIn from './views/LogIn.vue'
import Text from './views/Text.vue'
import Recipe from './views/Recipe.vue'
import Split from './views/Split.vue'

import MyWorks from './views/myworks/MyWorks.vue'
import TextEditor from './views/myworks/TextEditor.vue'
import RecipeEditor from './views/myworks/RecipeEditor.vue'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/profileNavBar', name: 'profileNavbar', component: ProfileNavBar },
  { path: '/search', name: 'search', component: Search },
  { path: '/signup', name: 'signup', component: SignUp },
  { path: '/login', name: 'login', component: LogIn },
  { path: '/texts/:textId', name: 'text_page', component: Text },
  { path: '/recipes/:recipeId', name: 'recipe_page', component: Recipe },
  { path: '/recommendations/:recipeId-:textId', name: 'split', component: Split },

  { path: '/my-works', component: MyWorks },
  { path: '/my-works/texts/new', component: TextEditor },
  { path: '/my-works/texts/:id/edit', component: TextEditor },
  { path: '/my-works/recipes/new', component: RecipeEditor },
  { path: '/my-works/recipes/:id/edit', component: RecipeEditor }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
