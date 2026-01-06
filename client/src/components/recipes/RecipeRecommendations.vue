<template>
  <div>
    <b-row class="mx-auto">{{ recommendationsMessage }}</b-row>
    <b-row v-for="text in this.texts" :key="text" id="recommendation" class="mx-auto my-1 px-2 py-1 fs-4 border border-2 rounded">
      <b-link class="text-start" id="recommendationLink" :to="{path : '/recommendations/' + this.$route.params.recipeId + '-' + text._textId}">{{ text.textTitle }}</b-link>
    </b-row>
  </div>
</template>

<script>
// @ is an alias for /src
import { Api } from '@/Api.js'

export default {
  name: 'recipe_recommendations',
  data() {
    return {
      recommendationsMessage: '',
      texts: ''
    }
  },
  methods: {
    async getRecommendations() {
      const recipeId = this.$route.params.recipeId
      await Api.get('/recommendations/' + recipeId + '/texts')
        .then(async response => {
          if (response.data.texts) {
            this.texts = response.data.texts
          }
          this.recommendationsMessage = response.data.message
        })
        .catch(error => {
          console.error(error.response)
        })
    }
  },
  // Before mount commands get executed once the website has built, but the components have not been loaded onto the browser yet
  beforeMount() {
    this.getRecommendations()
  }
}
</script>

<style scoped>
/*The deep selector here makes sure that the child component gets the css styling applied, without it for some reason didn't work when styling is scoped.
Check this for more info: https://vuejs.org/api/sfc-css-features.html#child-component-root-elements*/
#recommendation :deep(#recommendationLink) {
  color: var(--text);
  text-decoration: none;
}

#recommendation :deep(#recommendationLink):hover {
  color: var(--text-reversed) !important;
}

#recommendation{
  background-color: var(--primary);
  border-color: var(--primary) !important;
  transition: 0.5s;
}

#recommendation:hover{
  color: var(--text-reversed) !important;
  background-color: var(--accent);
  border-color: var(--accent) !important;
  transform: scale(1.05);
  cursor: pointer;
}
</style>
