<template>
  <div>
    <h1 class="display-5 fw-bold">Cookworm</h1>
    <p class="fs-4">Welcome to Cookworm, your recipes and reading website</p>

    <!-- Large search bar -->
    <b-nav-form class="w-50 mx-auto" @submit.prevent="redirect">
      <b-form-input size="lg" class="mx-sm-2" v-model="searchPrompt" placeholder="Search for literature and recipes"></b-form-input>
      <b-button to="/search" size="lg" class="my-2 my-sm-0" @click="savePrompt" type="submit">Enter</b-button>
    </b-nav-form>

    <b-card title="About us" style="max-width: 40rem;" class="w-50 my-2 mx-auto">
      <b-card-text>
        Cooking and reading to your heart's content.<br/>
        Find recipes that match the mood of what you are reading. Read what matches the food you are eating.
      </b-card-text>
    </b-card>
  </div>
</template>

<script>
export default {
  name: 'home',

  data() {
    return {
      searchPrompt: ''
    }
  },

  methods: {
    savePrompt() {
      // Local storage is a way to save information on the local browser, similarly to cookies, but here it can be used for just a simple variable.
      // To find out more check "https://v2.vuejs.org/v2/cookbook/client-side-storage.html"
      localStorage.lastSearch = this.searchPrompt
    },

    redirect() {
      this.savePrompt()
      this.$router.push('/search')
    }
  }
}
</script>
