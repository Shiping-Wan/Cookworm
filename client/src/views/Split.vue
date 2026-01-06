<template>
  <div>
    <b-container fluid="lg">
      <b-row>
        <!--Recipe column-->
        <b-col sm id="split" class="table-responsive col-lg-6">
          <b-row v-show="showRecipeInfo">
            <b-button id="return" class="mx-auto my-2" :to="{ path : '/recipes/' + this.$route.params.recipeId}">Go to the recipe's main page</b-button>
          </b-row>

          <b-row id="infobox" class="mx-auto my-2 rounded" v-show="showRecipeInfo">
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
        <b-col sm id="split" class="table-responsive col-lg-6">
          <b-row v-show="showTextInfo">
            <b-button id="return" class="mx-auto my-2" :to="{ path : '/texts/' + this.$route.params.textId}">Go to the literature's main page</b-button>
          </b-row>

          <b-row id="infobox" class="mx-auto my-2 rounded" v-show="showTextInfo">
            <b-row>
              <b-col class="mx-auto my-2">Length: {{ length }} words</b-col>
            </b-row>
            <b-row>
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
import RecipeContent from '@/components/recipes/RecipeContent.vue'
import TextContent from '@/components/texts/TextContent.vue'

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
          if (!response.data.recipe.duration) {
            this.durationExists = false
          }
          if (!response.data.recipe.difficulty) {
            this.difficultyExists = false
          }

          this.duration = response.data.recipe.duration
          this.difficulty = response.data.recipe.difficulty
          this.recipeAuthor = response.data.recipe.author.username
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
          this.length = response.data.text.textLength
          // Using substring here to get only the year, month and day for the release date (YYYY-MM-DD)
          this.date = response.data.text.releaseDate.substring(0, 10)
          this.textAuthor = response.data.text.author.username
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
/* Setting the breakpoint to the predefined width that corresponds to the bootstrap small size*/
@media only screen and (min-width: 576px) {
  #split{
    /*Setting the height of the split screen to be the height of the page minus the navbar height + a little margin,
    so the scroll bar shows up for both split screens before an outer scrollbar would show up for the whole page.*/
    max-height: calc(100vh - 76px);
  }
}

/* Break point for extra large screens */
@media only screen and (min-width: 2558px) {
  #split, #return{
    /* Increasing font size to help readability on large screens. */
    font-size: 130%;
  }
}

#infobox{
  background-color: var(--primary);
}

#return{
  color: var(--text);
  background-color: var(--secondary);
  border-color: var(--secondary);
  width: 50%;
  transition: 0.5s;
}

#return:hover{
  color: var(--text-reversed);
  background-color: var(--accent);
  transform: scale(1.1);
}

#split::-webkit-scrollbar {
  width: 10px;
}

#split::-webkit-scrollbar-thumb {
  background: var(--secondary);
  border-radius: 5px;
}

#split::-webkit-scrollbar-thumb:hover {
  background: var(--accent);
}
</style>
