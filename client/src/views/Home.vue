<template>
  <b-container>
    <h1 class="display-5 fw-bold">Cookworm</h1>
    <p class="fs-4">Welcome to Cookworm, a website that combines cooking and reading!</p>

    <!-- Large search bar -->
    <b-nav-form class="w-75 mx-auto" @submit.prevent="redirect">
      <b-form-input id="searchbar" class="mx-2" v-model="searchPrompt" placeholder="Search"></b-form-input>
      <b-button id="search-button" to="/search" class="my-2 my-sm-0" @click="savePrompt" type="submit">Enter</b-button>
    </b-nav-form>

    <b-container>
      <b-card-group deck>
        <b-card id="info-panel" title="About us" class="my-2 mx-auto">
          <b-card-text>
            Cooking and reading to your heart's content!<br/>
            Find recipes that match the mood of what you are reading. Read what matches the food you are eating.
          </b-card-text>
        </b-card>

        <b-card id="info-panel" title="About us" class="my-2 mx-auto">
          <b-card-text>
            Cooking and reading to your heart's content!<br/>
            Find recipes that match the mood of what you are reading. Read what matches the food you are eating.
          </b-card-text>
        </b-card>
      </b-card-group>
    </b-container>
  </b-container>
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

<style>
/* Break point for extra large screens */
@media only screen and (min-width: 2558px) {
  #searchbar, #search-button, #info-panel{
    /* Increasing font size to help readability on large screens. */
    font-size: 130%;
  }
}

#searchbar{
  color: var(--text);
  background-color: var(--primary);
  border-color: var(--primary);
}

.form-control::placeholder {
  color: var(--text);
}

#search-button{
  color: var(--text);
  background-color: var(--secondary);
  border-color: var(--secondary);
  transition: 0.5s;
}

#search-button:hover{
  color: var(--text-reversed);
  background-color: var(--accent);
  border-color: var(--accent);
  transform: scale(1.1);
}

#info-panel{
  color: var(--text);
  background-color: var(--secondary);
  border-color: var(--secondary);
}
</style>
