<template>
    <div>
        <h1 class="display-5 fw-bold">Recipe content test</h1>
        <p class="fs-4">Here is the recipe with ID {{ this.$route.params.recipeId }}:<br/>
            {{ recipe_content }}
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
      recipe_content: ''
    }
  },
  methods: {
    async getRecipe() {
      // The this.$route lets you access the URL of the page, so we can get the ID written in the url bar.
      const recipeId = this.$route.params.recipeId
      await Api.get('/recipes/' + recipeId)
        .then(response => {
          this.recipe_content = response.data.recipe
        })
        .catch(error => {
          this.recipe_content = error.response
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
