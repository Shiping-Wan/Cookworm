<template>
    <div>
      <b-container>
        <b-row>
          <!--Recipe column-->
          <b-col id="split" class="table-responsive">
            <b-row v-show="showRecipeInfo">
              <b-button class="mx-auto my-2" variant="secondary" :to="{ path : '/texts/' + this.$route.params.textId}">X</b-button>
            </b-row>

            <b-row class="mx-auto my-2 border rounded" v-show="showRecipeInfo">
              <b-row v-show="durationExists">
                <b-col class="mx-auto my-2">Duration: {{ duration }} minutes</b-col>
              </b-row>
              <b-row v-show="difficultyExists">
                <b-col class="mx-auto my-2">Difficulty: {{ difficulty }}</b-col>
              </b-row>
              <b-row>
                <b-col class="mx-auto my-2">Author: {{ recipeAuthor }}</b-col>
              </b-row>
            </b-row>

            <b-row>
              <recipe-content></recipe-content>
            </b-row>
          </b-col>

          <!--Text column-->
          <b-col id="split" class="table-responsive">
            <b-row v-show="showTextInfo">
              <b-button class="mx-auto my-2" variant="secondary" :to="{ path : '/recipes/' + this.$route.params.recipeId}">X</b-button>
            </b-row>

            <b-row class="mx-auto my-2 border rounded" v-show="showTextInfo">
              <b-row v-show="durationExists">
                 <b-col class="mx-auto my-2">Length: {{ length }} words</b-col>
              </b-row>
              <b-row v-show="difficultyExists">
               <b-col class="mx-auto my-2">Release date: {{ date }}</b-col>
              </b-row>
              <b-row>
                <b-col class="mx-auto my-2">Author: {{ textAuthor }}</b-col>
              </b-row>
            </b-row>

            <b-row>
              <text-content></text-content>
            </b-row>
          </b-col>
        </b-row>
      </b-container>
    </div>
</template>

<script>
// @ is an alias for /src
import { Api } from '@/Api'
import RecipeContent from '../components/RecipeContent.vue'
import TextContent from '../components/TextContent.vue'

export default {
  components: { RecipeContent, TextContent },
  name: 'split',
  data() {
    return {
      showRecipeInfo: true,
      showTextInfo: true,
      durationExists: true,
      difficultyExists: true,
      duration: '',
      difficulty: '',
      recipeAuthor: '',
      date: '',
      length: '',
      textAuthor: ''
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
          this.recipeAuthor = user.data.username
        })
        .catch(error => {
          console.error(error.response)
          this.showRecipeInfo = false
        })
    },
    async getText() {
      // The this.$route lets you access the URL of the page, so we can get the ID written in the url bar.
      const textId = this.$route.params.textId
      await Api.get('/texts/' + textId)
        .then(async response => {
          const author = response.data.text.author
          const user = await Api.get('/users/' + author)

          this.length = response.data.text.textLength
          // Using substring here to get only the year, month and day for the release date (YYYY-MM-DD)
          this.date = response.data.text.releaseDate.substring(0, 10)
          this.textAuthor = user.data.username
        })
        .catch(error => {
          console.error(error.response)
          this.showTextInfo = false
        })
    }
  },
  // Before mount commands get executed once the website has built, but the components have not been loaded onto the browser yet
  beforeMount() {
    this.getRecipe()
    this.getText()
  }
}
</script>

<style>
#split{
  /*Setting the height of the split screen to be the height of the page minus the navbar height + a little margin,
  so the scroll bar shows up for both split screens before an outer scrollbar would show up for the whole page.*/
  max-height: calc(100vh - 76px);
}
</style>
