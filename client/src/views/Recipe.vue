<template>
  <div>
    <recipe-info></recipe-info>
    <save-to-favorites
      v-if="recipeId !== null"
      content-type="recipe"
      :content-id="recipeId"
      @saved="onSaved"
    />
    <recipe-content></recipe-content>

    <vote-container
      :content-id="recipeId"
      content-type="recipes"
      :allow-vote=loggedIn
    />
  </div>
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
      loggedIn: true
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
    this.checkUser()
  }
}
</script>
