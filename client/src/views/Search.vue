<template>
  <b-container id="search-page">
    <h1 id="title" class="display-5 fw-bold text-center">Search Results</h1>
    <p id="subtitle" v-show="searchPrompt.length != 0" class="fs-4 text-center">Showing results for: {{ searchPrompt || '' }}</p>
    <p id="subtitle" v-show="searchPrompt.length === 0" class="fs-4 text-center">Search with the search bar or filter results by clicking the button!</p>

    <b-nav-form class="w-75 mx-auto mb-4" @submit.prevent="handleSubmit">
      <b-form-input
        v-model="input"
        size="lg"
        class="mx-2"
        id="searchbar"
        placeholder="Search here" />
      <b-button id="search-button" size="lg" class="ml-2 my-0" type="submit">Enter</b-button>
    </b-nav-form>

    <b-row>
      <FiltersSidebar @filtersChanged="handleFiltersChanged" />

      <b-card id="content-card"
          v-for="content in results"
          :key="content.type + '-' + content._id"
          class="mb-3 result-card"
          @click="goToContent(content)"
      >
        <i v-show="content.type === 'text'" class="bi bi-book-fill"></i>
        <i v-show="content.type === 'recipe'" class="bi bi-fork-knife"></i>
        <h5>{{ content.title }}</h5>
        <p class="mb-0">{{ content.preview }}...</p>
      </b-card>

      <p v-if="!results.length" class="text-center">
        No results found!
      </p>

      <b-pagination
        v-if="totalPages > 1"
        v-model="currentPage"
        :total-rows="totalCount"
        :per-page="limit"
        align="center"
        class="mt-4"
        id="pagination"
      />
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
      localStorage.lastSearch = this.searchPrompt
      this.currentPage = 1
      this.fetchResults()
    },

    // This function is called when the filtersChanged signal is received from FiltersSidebar.vue
    // which also passes the updated filter as an argument
    handleFiltersChanged(filters) {
      this.activeFilters = filters
      this.currentPage = 1
      this.fetchResults()
    },

    async fetchResults() {
      try {
        const params = {
          search: this.searchPrompt,
          page: this.currentPage
        }

        const type = this.activeFilters.contentTypes

        if (type === 'text' || type === 'recipe') {
          params.type = type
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
        console.error(error.response)
      }
    },

    goToContent(item) {
      if (!item.contentPageLink) {
        console.error('Missing HATEOAS link: ', item)
        return
      }

      // Here, the content page URL comes already without the /api/v1 prefix, so it can be directly pushed.
      const contentPageURL = item.contentPageLink
      this.$router.push(contentPageURL)
    }
  },

  watch: {
    // Monitor page changes
    currentPage() {
      this.fetchResults()
    }
  },

  beforeMount() {
    // Here we check if any previous search prompts exist, restoring the last search the user made, which includes both the homepage and this search page
    if (localStorage.lastSearch) {
      this.searchPrompt = localStorage.lastSearch
    }

    this.fetchResults()
  }
}
</script>

<style scoped>
/* Break point for extra large screens */
@media only screen and (min-width: 2558px) {
  #search-page{
    /* Increasing font size to help readability on large screens. */
    font-size: 130%;
  }
}

#content-card {
  color: var(--text);
  background-color: var(--primary);
  border-color: var(--primary) !important;
  transition: 0.5s;
}

#content-card:hover {
  color: var(--text-reversed) !important;
  background-color: var(--accent);
  border-color: var(--accent) !important;
  transform: scale(1.05);
  cursor: pointer;
}

#pagination :deep(.page-link) {
  color: var(--text);
  background-color: var(--secondary);
  border-color: var(--accent);
  transition: 0.3s;
}

#pagination :deep(.active > .page-link) {
  color: var(--text-reversed);
  background-color: var(--accent);
  border-color: var(--accent);
}
</style>
