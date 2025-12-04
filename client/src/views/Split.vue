<template>
    <div>
      <b-container>
        <b-row>
          <b-col>
            <recipe-content></recipe-content>
          </b-col>
          <b-col>
            <text-content></text-content>
          </b-col>
        </b-row>
      </b-container>
    </div>
</template>

<script>
import RecipeContent from '../components/RecipeContent.vue'
import TextContent from '../components/TextContent.vue'

export default {
  components: { RecipeContent, TextContent },
  name: 'split'
}
</script>
