<template>
    <div>
        <!--Information panel-->
      <b-container class="recipe-auxiliary-data my-2" v-show="show">
        <b-row class="mx-auto my-2 border rounded">
          <b-col cols="6" class="mx-auto my-2 table-responsive">
            <recipe-recommendations></recipe-recommendations>
          </b-col>
          <b-col>
            <b-row v-show="durationExists">
                <b-col class="mx-auto my-2">Duration: {{ duration }} minutes</b-col>
            </b-row>
            <b-row v-show="difficultyExists">
                <b-col class="mx-auto my-2">Difficulty: {{ difficulty }}</b-col>
            </b-row>
            <b-row>
                <b-col class="mx-auto my-2">Author: {{ author }}</b-col>
            </b-row>
          </b-col>
        </b-row>
        <b-row class="mx-auto my-2 border rounded">
          <b-col class="mx-auto my-2">Flavors:
            <div v-for="flavor in this.flavors" :key="flavor">{{ flavor }}</div>
          </b-col>
          <b-col class="mx-auto my-2">Textures:
            <div v-for="texture in this.textures" :key="texture"> {{ texture }}</div>
          </b-col>
        </b-row>
      </b-container>
    </div>
</template>

<script>
// @ is an alias for /src
import { Api } from '@/Api'
import RecipeRecommendations from './RecipeRecommendations.vue'

export default {
  components: { RecipeRecommendations },
  name: 'recipe_info',
  data() {
    return {
      duration: '',
      difficulty: '',
      author: '',
      flavors: '',
      textures: '',
      show: true, // This variable is in charge of the auxiliary data being shown, as it needs to be hidden in case there is an error.
      durationExists: true,
      difficultyExists: true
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

          if (!response.data.recipe.duration) {
            this.durationExists = false
          }
          if (!response.data.recipe.difficulty) {
            this.difficultyExists = false
          }

          this.duration = response.data.recipe.duration
          this.difficulty = response.data.recipe.difficulty
          this.author = user.data.username
          this.flavors = response.data.recipe.flavorProfiles
          this.textures = response.data.recipe.textures
        })
        .catch(error => {
          console.error(error.response)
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

<style scoped>
.table-responsive {
  max-height: 6rem;
}
</style>
