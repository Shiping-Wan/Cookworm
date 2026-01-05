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
      :content-id="Number($route.params.recipeId)"
      content-type="Recipe"
    />
  </div>
</template>

<script>
import RecipeInfo from '@/components/recipes/RecipeInfo.vue'
import RecipeContent from '@/components/recipes/RecipeContent.vue'
import SaveToFavorites from '@/components/favorites/SaveToFavorites.vue'
import VoteContainer from '@/components/VoteContainer.vue'

export default {
  name: 'recipe_page',
  components: { VoteContainer, RecipeInfo, RecipeContent, SaveToFavorites },

  methods: {
    onSaved() {
      alert('Saved to favorites!')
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
  }
}
</script>
