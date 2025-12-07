<template>
  <b-container fluid>
    <h1 class="display-5 fw-bold text-center">Search Results</h1>
    <p class="fs-4 text-center">Search results for: {{ searchPrompt || '' }}</p>

    <b-nav-form class="w-50 mx-auto mb-4" @submit.prevent="handleSubmit">
      <b-form-input
        v-model="input"
        size="lg"
        placeholder="Search here" />
      <b-button size="lg" class="ml-2" type="submit">Enter</b-button>
    </b-nav-form>

    <b-row>
      <b-col cols="9" class="mx-auto">
        <b-card id="content-card"
          v-for="content in results"
          :key="content.type + '-' + content.id"
          class="mb-3 result-card"
          @click="goToContent(content)"
        >
          <h5>{{ content.title }}</h5>
          <p class="text-muted mb-0">{{ content.preview }}...</p>
        </b-card>

        <p v-if="results.length === 0" class="text-center text-muted">No results found.</p>

        <b-pagination
          v-if="totalPages > 1"
          v-model="currentPage"
          :total-rows="totalCount"
          :per-page="limit"
          align="center"
          class="mt-4"
        />
      </b-col>
    </b-row>
  </b-container>
</template>

<script>
// @ is an alias for /src
import { Api } from '@/Api'

export default {
  name: 'search',
  data() {
    return {
      searchPrompt: '',
      input: '',
      currentPage: 1,
      limit: 5,
      totalCount: 0,
      totalPages: 0,
      // All results from the queries
      allResults: [],
      // The currently visible slice of 'allResults' on a specific page based on the calculated offset
      results: []
    }
  },
  methods: {
    handleSubmit() {
      this.searchPrompt = this.input.trim()
      // Reset the page on a new search
      this.currentPage = 1
      this.combineResults()
    },

    async getTexts() {
      try {
        const params = { search: this.searchPrompt }
        const response = await Api.get('/texts', { params })
        const texts = response.data.texts
        const formattedTexts = []

        for (const text of texts) {
          const formatted = {
            id: text._textId,
            type: 'text',
            title: text.textTitle,
            preview: text.textBody.slice(0, 100)
          }
          formattedTexts.push(formatted)
        }
        return formattedTexts
      } catch (error) {
        console.error(error.response)
        return []
      }
    },

    async getRecipes() {
      try {
        const params = { search: this.searchPrompt }
        const response = await Api.get('/recipes', { params })
        const recipes = response.data.recipes
        const formattedRecipes = []

        for (const recipe of recipes) {
          const formatted = {
            id: recipe._recipeId,
            type: 'recipe',
            title: recipe.recipeTitle,
            preview: recipe.instructions.slice(0, 100)
          }
          formattedRecipes.push(formatted)
        }
        return formattedRecipes
      } catch (error) {
        console.error(error.response)
        return []
      }
    },

    paginateResults() {
      const start = (this.currentPage - 1) * this.limit
      const end = this.currentPage * this.limit

      // Slice the array "allResults" to get only the results for the current page
      this.results = this.allResults.slice(start, end)
    },

    async combineResults() {
      try {
        const texts = await this.getTexts()
        const recipes = await this.getRecipes()

        // Combine two arrays into one
        this.allResults = [...texts, ...recipes]

        // Sort the allResults array by alphabetical order of the title, using localCompare
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/localeCompare
        this.allResults.sort((a, b) => a.title.localeCompare(b.title))

        // Reset the page on a new search
        this.currentPage = 1

        this.totalCount = this.allResults.length
        this.totalPages = Math.ceil(this.totalCount / this.limit)

        this.paginateResults()
      } catch (error) {
        console.error(error.response)
      }
    },

    goToContent(item) {
      if (item.type === 'text') {
        this.$router.push(`/texts/${item.id}`)
      } else if (item.type === 'recipe') {
        this.$router.push(`/recipes/${item.id}`)
      }
    }
  },

  watch: {
    // Monitor page changes
    currentPage(newPage, oldPage) {
      if (newPage !== oldPage && this.allResults.length > 0) {
        // If the user switch to a new page, re-calculate the contents displayed
        this.paginateResults()
      }
    }
  },

  // Before mount commands get executed once the website has built, but the components have not been loaded onto the browser yet
  beforeMount() {
    this.combineResults()
  }
}
</script>

<style scoped>
#content-card:hover {
  background-color: #b4b4b4;
  cursor: pointer;
}
</style>
