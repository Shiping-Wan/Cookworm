<template>
  <div>
    <recipe-info></recipe-info>
    <recipe-content></recipe-content>
  </div>
</template>

<script>
import RecipeContent from '@/components/recipes/RecipeContent.vue'
import RecipeInfo from '@/components/recipes/RecipeInfo.vue'

export default {
  components: { RecipeInfo, RecipeContent },
  name: 'recipe_page'
}
</script>
