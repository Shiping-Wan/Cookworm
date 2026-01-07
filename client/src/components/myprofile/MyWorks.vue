<template>
  <b-container class="mt-4">
    <h1 id="title" class="display-5 fw-bold">My Works</h1>

    <b-button to="/profile/my-works/texts/new" id="profile-button" class="mb-3 mx-2">
      + New Text
    </b-button>
    <b-button to="/profile/my-works/recipes/new" id="profile-button" class="mb-3 ml-2 mx-2">
      + New Recipe
    </b-button>

    <h2>Texts</h2>

    <p v-if="texts.length === 0">
      You have not posted any texts yet.
    </p>

    <b-list-group id="works-list" v-else>
      <b-list-group-item
        v-for="text in texts"
        :key="text._textId"
        class="d-flex justify-content-between align-items-center"
      >
        {{ text.textTitle }}

        <div>
          <b-button id="profile-button" class="mx-2" :to="`/profile/my-works/texts/${text._textId}/edit`">
            Edit
          </b-button>
          <b-button
            class="ml-2"
            id="profile-button"
            @click="deleteText(text._textId)"
          >
            Delete
          </b-button>
        </div>
      </b-list-group-item>
    </b-list-group>

    <h2 class="mt-4">Recipes</h2>

    <p v-if="recipes.length === 0">
      You have not posted any recipes yet.
    </p>

    <b-list-group id="works-list" v-else>
      <b-list-group-item
        v-for="recipe in recipes"
        :key="recipe._recipeId"
        class="d-flex justify-content-between"
      >
        {{ recipe.recipeTitle }}

        <div>
          <b-button id="profile-button" class="mx-2" :to="`/profile/my-works/recipes/${recipe._recipeId}/edit`">
            Edit
          </b-button>
          <b-button
            class="ml-2"
            id="profile-button"
            @click="deleteRecipe(recipe._recipeId)"
          >
            Delete
          </b-button>
        </div>
      </b-list-group-item>
    </b-list-group>
  </b-container>
</template>

<script>
import { Api } from '@/Api.js'

export default {
  data() {
    return {
      texts: [],
      recipes: [],
      userID: '',
      isLoggedIn: false
    }
  },

  methods: {
    async deleteText(id) {
      if (!confirm('Are you sure you want to delete this text?')) {
        return
      }
      await Api.delete(`/texts/${id}`)
      this.texts = this.texts.filter(text => text._textId !== id)
    },

    async deleteRecipe(id) {
      if (!confirm('Are you sure you want to delete this recipe?')) {
        return
      }
      await Api.delete(`/recipes/${id}`)
      this.recipes = this.recipes.filter(recipe => recipe._recipeId !== id)
    }
  },

  async mounted() {
    try {
      const authRes = await Api.get('/auth')
      this.userID = authRes.data.userID.toString()
      this.isLoggedIn = authRes.data.loggedIn

      const textRes = await Api.get('/texts')
      const recipeRes = await Api.get('/recipes')

      this.texts = textRes.data.texts.filter(
        text => text.author?.toString() === this.userID
      )

      this.recipes = recipeRes.data.recipes.filter(
        recipe => recipe.author?.toString() === this.userID
      )
    } catch (err) {
      if (this.isLoggedIn === false) {
        this.$router.push('/login')
      }
    }
  }
}
</script>

<style scoped>
#works-list :deep(.list-group-item){
  color: var(--text);
  background-color: var(--primary);
  border-color: var(--secondary);
}
</style>
