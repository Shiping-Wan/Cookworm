<template>
    <div>
      <!--Information panel-->
      <b-container class="recipe-auxiliary-data my-2 border border-2" v-show="show">
        <b-row class="mx-auto my-2 border">
          <b-col cols="6" class="mx-auto my-2" align-self="center">Recommendations placeholder</b-col>
          <b-col>
            <b-row>
                <b-col class="mx-auto my-2">Duration: {{ duration }} minutes</b-col>
            </b-row>
            <b-row>
                <b-col class="mx-auto my-2">Difficulty: {{ difficulty }}</b-col>
            </b-row>
            <b-row>
                <b-col class="mx-auto my-2">Author: {{ author }}</b-col>
            </b-row>
          </b-col>
        </b-row>
        <b-row class="mx-auto my-2 border">
          <b-col class="mx-auto my-2">Flavors:
            <div v-for="flavor in this.flavors" :key="flavor">{{ flavor }}</div>
          </b-col>
          <b-col class="mx-auto my-2">Textures:
            <div v-for="texture in this.textures" :key="texture"> {{ texture }}</div>
          </b-col>
        </b-row>
      </b-container>

      <!--Titles-->
      <hr class="border-3">
      <!-- This title only shows up if there is an error, displaying the status code and message -->
      <h1 v-if="error.length" class="display-5 fw-bold">Error {{ status }} : {{ error }}</h1>
      <h1 class="display-5 fw-bold">{{ title }}</h1>
      <hr class="border-3">

      <!--Content-->
      <b-container class="text-start">
        <b-row>
            <b-col cols="4" class="mx-auto my-2">
                <ul class="list-group">
                    <li v-for="ingredient in this.ingredients" :key="ingredient" class="list-group-item"> {{ ingredient }}</li>
                </ul>
            </b-col>
            <b-col cols="8" class="mx-auto my-2">{{ instructions }}</b-col>
        </b-row>
       </b-container>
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
      textures: '',
      error: '',
      status: '',
      show: true // This variable is in charge of the auxiliary data being shown, as it needs to be hidden in case there is an error.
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
          this.error = error.response.data.error
          this.status = error.response.status
          this.show = false
        })
    }
  },
  // Before mount commands get executed once the website has built, but the components have not been loaded onto the browser yet
  beforeMount() {
    this.getRecipe()
  }
}
</script>
