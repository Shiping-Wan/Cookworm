<template>
  <b-container>
    <h1 id="title" class="display-5 fw-bold">Cookworm</h1>
    <p id="subtitle" class="fs-4">Welcome to Cookworm, a website that combines cooking and reading!</p>

    <!-- Large search bar -->
    <b-nav-form class="w-75 mx-auto" @submit.prevent="redirect">
      <b-form-input id="searchbar" size="lg" class="mx-2" v-model="searchPrompt" placeholder="Search"></b-form-input>
      <b-button id="search-button" size="lg" to="/search" class="my-0" @click="savePrompt" type="submit">Enter</b-button>
    </b-nav-form>

    <b-container>
      <b-card-group deck>
        <b-card id="info-panel" title="About us" class="text-sm-start my-3 mx-auto">
          <b-card-text>
            Our aim is to showcase recipes and literature that fit together in terms of style! <br/>
            Each recipe and literature has tags that represent the textures and flavors that best fit the reading material. <br/>
            When a recipe and literature have the same exact tags you can read them side-by-side!
          </b-card-text>
        </b-card>

        <b-card id="info-panel" title="Features" class="text-sm-start my-3 mx-auto">
            <ul class="list-group">
              <li id="features" class="list-group-item">Browse and publish recipes and literature!</li>
              <li id="features" class="list-group-item">Split screen reading for matching recipes and literature!</li>
              <li id="features" class="list-group-item">Community voting on what tags fit the reading material best!</li>
              <li id="features" class="list-group-item">Save your favorite reads!</li>
            </ul>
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

#title{
  margin: 2rem 0rem 0rem 0rem;
}

#subtitle{
  margin: 0rem 0rem 2rem 0rem;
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

#features{
  color: var(--text);
  background-color: var(--secondary);
  border-color: var(--secondary);
  text-align: left;
}

/* With the :before scoping we select the space right before the element gets shown
and we can assign styling and content to this area, creating the bullet points. */
#features:before{
  content: "•";
  color: var(--accent);
  font-weight: bold;
  display: inline-block;
  width: 10px;
}
</style>
