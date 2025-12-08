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
      <b-col cols="3">
        <FiltersSidebar @filtersChanged="handleFiltersChanged" />
      </b-col>

      <b-col cols="9">
        <b-card id="content-card"
                v-for="content in results"
                :key="content.type + '-' + content._id"
                class="mb-3 result-card"
                @click="goToContent(content)"
        >
          <h5>{{ content.title }}</h5>
          <p class="text-muted mb-0">{{ content.preview }}...</p>
        </b-card>

        <p v-if="!results.length" class="text-center text-muted">
          No results found.
        </p>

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
import { Api } from '@/Api'
import FiltersSidebar from '@/components/FiltersSidebar.vue'

export default {
  name: 'search',
  components: { FiltersSidebar },

  data() {
    return {
      searchPrompt: '',
      input: '',
      currentPage: 1,
      limit: 5,
      totalCount: 0,
      totalPages: 0,
      results: [],
      // Receive active filters from FiltersSidebar
      activeFilters: {
        flavors: [],
        textures: [],
        contentTypes: []
      }
    }
  },

  methods: {
    handleSubmit() {
      this.searchPrompt = this.input.trim()
      this.currentPage = 1
      this.fetchResults()
    },

    async fetchResults() {
      try {
        const params = {
          search: this.searchPrompt,
          page: this.currentPage
        }

        const types = this.activeFilters.contentTypes

        // If both types selected, display nothing. No item can be text and recipe simultaneously.
        if (types.length === 2) {
          this.results = []
          this.totalCount = 0
          this.totalPages = 0
          return
        }

        if (types.length === 1) {
          params.type = types[0]
        }

        // Flavor filters
        if (this.activeFilters.flavors.length) {
          params.flavors = this.activeFilters.flavors.join(',')
        }

        // Texture filters
        if (this.activeFilters.textures.length) {
          params.textures = this.activeFilters.textures.join(',')
        }

        const response = await Api.get('/search', { params })

        this.results = response.data.results
        this.totalCount = response.data.totalCount
        this.totalPages = response.data.totalPages
      } catch (error) {
        console.error(error)
      }
    },

    handleFiltersChanged(filters) {
      this.activeFilters = filters
      this.currentPage = 1
      this.fetchResults()
    },

    goToContent(item) {
      if (item.type === 'text') {
        this.$router.push(`/texts/${item._textId}`)
      } else if (item.type === 'recipe') {
        this.$router.push(`/recipes/${item._recipeId}`)
      }
    }
  },

  watch: {
    currentPage() {
      this.fetchResults()
    }
  },

  beforeMount() {
    this.fetchResults()
  }
}
</script>

<style scoped>
#content-card:hover {
  background-color: #b4b4b4;
  cursor: pointer;
}
</style>
