<template>
  <b-container id="recipe-page">
    <b-row>
      <b-col v-show="showInfo" id="test" lg="4" class="mx-auto my-2">
        <recipe-info></recipe-info>

        <save-to-favorites
          v-if="recipeId !== null"
          content-type="recipe"
          :content-id="recipeId"
          @saved="onSaved"
        />

        <vote-container
          :content-id="recipeId"
          content-type="recipes"
          :allow-vote=loggedIn
        />
      </b-col>
      <b-col lg="8" class="mx-auto my-2"><recipe-content></recipe-content></b-col>
    </b-row>
  </b-container>
</template>

<script>
import RecipeInfo from '@/components/recipes/RecipeInfo.vue'
import RecipeContent from '@/components/recipes/RecipeContent.vue'
import SaveToFavorites from '@/components/favorites/SaveToFavorites.vue'
import VoteContainer from '@/components/VoteContainer.vue'
import { Api } from '@/Api.js'

export default {
  name: 'recipe_page',
  components: { VoteContainer, RecipeInfo, RecipeContent, SaveToFavorites },

  data() {
    return {
      loggedIn: true,
      showInfo: true
    }
  },

  methods: {
    onSaved() {
      alert('Saved to favorites!')
    },

    async checkUser() {
      await Api.get('/auth')
        .then(async response => {
          this.loggedIn = response.data.loggedIn
        })
        .catch(error => {
          console.error(error.response)
        })
    },

    async getRecipe() {
      // The this.$route lets you access the URL of the page, so we can get the ID written in the url bar.
      const recipeId = this.$route.params.recipeId
      await Api.get('/recipes/' + recipeId)
        .catch(error => {
          // This get is only used to hide the auxualry information in case the recipe does not exist
          console.error(error.response)
          this.showInfo = false
        })
    }
  },

  computed: {
    // Extracts recipeId from the route and converts it to a number
    recipeId() {
      const ID = Number(this.$route.params.recipeId)
      if (Number.isInteger(ID)) {
        return ID
      }
      return null
    }
  },

  beforeMount() {
    this.getRecipe()
    this.checkUser()
  }
}
</script>

<style scoped>
/* Break point for extra large screens */
@media only screen and (min-width: 2558px) {
  #recipe-page{
    /* Increasing font size to help readability on large screens. */
    font-size: 130%;
  }
}
</style>
