<template>
    <div>
        <h1 class="display-5 fw-bold">Recipe content test</h1>
        <p class="fs-4">Here is the recipe with ID {{ this.$route.params.recipeId }}:<br/>
        <b-list-group>
          <b-list-group-item>Title: {{ title }}</b-list-group-item>
          <b-list-group-item>Ingredients:
            <b-list-group-item v-for="ingredient in this.ingredients" :key="ingredient"> {{ ingredient }} </b-list-group-item>
          </b-list-group-item>
          <b-list-group-item>Instructions: {{ instructions }}</b-list-group-item>
          <b-list-group-item>Duration: {{ duration }} minutes</b-list-group-item>
          <b-list-group-item>Difficulty: {{ difficulty }}</b-list-group-item>
          <b-list-group-item>Author: {{ author }}</b-list-group-item>
          <b-list-group-item>Flavors:
            <b-list-group-item v-for="flavor in this.flavors" :key="flavor"> {{ flavor }} </b-list-group-item>
          </b-list-group-item>
          <b-list-group-item>Textures:
            <b-list-group-item v-for="texture in this.textures" :key="texture"> {{ texture }} </b-list-group-item>
          </b-list-group-item>
        </b-list-group>
        </p>
  </div>
</template>

<script>
// @ is an alias for /src
import { Api } from '@/Api'

export default {
  name: 'recipe_content',
  data() {
    return {
      title: '',
      ingredients: '',
      instructions: '',
      duration: '',
      difficulty: '',
      author: '',
      flavors: '',
      textures: ''
    }
  },
  methods: {
    async getRecipe() {
      // The this.$route lets you access the URL of the page, so we can get the ID written in the url bar.
      const recipeId = this.$route.params.recipeId
      await Api.get('/recipes/' + recipeId)
        .then(async response => {
          const author = response.data.recipe.author
          const user = await Api.get('/users/' + author)

          this.title = response.data.recipe.recipeTitle
          this.ingredients = response.data.recipe.ingredients
          this.instructions = response.data.recipe.instructions
          this.duration = response.data.recipe.duration
          this.difficulty = response.data.recipe.difficulty
          this.author = user.data.username
          this.flavors = response.data.recipe.flavorProfiles
          this.textures = response.data.recipe.textures
        })
        .catch(error => {
          console.error(error.response)
        })
    }
  },
  // Before mount commands get executed once the website has built, but the components have not been loaded onto the browser yet
  beforeMount() {
    this.getRecipe()
  }
}
</script>

<style>
.btn_message {
  margin-bottom: 1em;
}
</style>
