<template>
  <div>
    <!--Titles-->
    <hr class="border-3">
    <!-- This title only shows up if there is an error, displaying the status code and message -->
    <h1 v-if="error.length" class="display-5 fw-bold">Error {{ status }} : {{ error }}</h1>
    <h1 class="display-5 fw-bold">{{ title }}</h1>
    <hr class="border-3">

    <!--Content-->
    <b-container class="text-start" style="white-space: pre-line"> <!--The styling here makes sure that a new line is properly displayed on the content page.-->
      <b-row>
          <b-col sm cols="4" class="mx-auto my-2">
              <ul class="list-group">
                <li v-for="ingredient in this.ingredients" :key="ingredient" class="list-group-item"> {{ ingredient }}</li>
              </ul>
          </b-col>
          <b-col sm cols="8" class="mx-auto my-2">{{ instructions }}</b-col>
      </b-row>
    </b-container>
  </div>
</template>

<script>
// @ is an alias for /src
import { Api } from '@/Api.js'

export default {
  name: 'recipe_content',
  data() {
    return {
      title: '',
      ingredients: '',
      instructions: '',
      error: '',
      status: ''
    }
  },
  methods: {
    async getRecipe() {
      // The this.$route lets you access the URL of the page, so we can get the ID written in the url bar.
      const recipeId = this.$route.params.recipeId
      await Api.get('/recipes/' + recipeId)
        .then(async response => {
          this.title = response.data.recipe.recipeTitle
          this.ingredients = response.data.recipe.ingredients
          this.instructions = response.data.recipe.instructions
        })
        .catch(error => {
          console.error(error.response)
          this.error = error.response.data.error
          this.status = error.response.status
        })
    }
  },
  // Before mount commands get executed once the website has built, but the components have not been loaded onto the browser yet
  beforeMount() {
    this.getRecipe()
  }
}
</script>
