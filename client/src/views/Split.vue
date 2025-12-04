<template>
    <div>
      <recipe-page></recipe-page>
      <text-page></text-page>
    </div>
</template>

<script>
import RecipePage from './Recipe.vue'
import TextPage from './Text.vue'

export default {
  components: { RecipePage, TextPage },
  name: 'split'
}
</script>
