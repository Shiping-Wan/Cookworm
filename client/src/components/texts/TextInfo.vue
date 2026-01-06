<template>
  <!--Information panel-->
  <b-container class="my-2 " v-show="show">
    <b-row id="recommendations" class="mx-auto my-2 border rounded">
        <text-recommendations></text-recommendations>
    </b-row>

    <b-row id="information-box" class="mx-auto my-2 border rounded">
      <b-col>
        <b-row>
          <b-col class="mx-auto my-2">Length: {{ length }} words</b-col>
        </b-row>
        <b-row>
          <b-col class="mx-auto my-2">Release date: {{ date }}</b-col>
        </b-row>
        <b-row>
          <b-col class="mx-auto my-2">Author: {{ author }}</b-col>
        </b-row>
      </b-col>
    </b-row>

    <b-row id="tags" class="mx-auto my-2 border rounded">
      <b-col class="mx-auto my-2">Flavors:
        <div v-for="flavor in this.flavors" :key="flavor._id">{{ flavor.flavor.charAt(0).toUpperCase() + flavor.flavor.slice(1) }}</div>
      </b-col>
      <b-col class="mx-auto my-2">Textures:
        <div v-for="texture in this.textures" :key="texture._id"> {{ texture.texture.charAt(0).toUpperCase() + texture.texture.slice(1) }}</div>
      </b-col>
    </b-row>
  </b-container>
</template>

<script>
// @ is an alias for /src
import { Api } from '@/Api.js'
import TextRecommendations from '@/components/texts/TextRecommendations.vue'

export default {
  components: { TextRecommendations },
  name: 'text_info',
  data() {
    return {
      length: '',
      date: '',
      author: '',
      flavors: [],
      textures: [],
      show: true // This variable is in charge of the auxiliary data being shown, as it needs to be hidden in case there is an error.
    }
  },
  methods: {
    async getText() {
      // The this.$route lets you access the URL of the page, so we can get the ID written in the url bar.
      const textId = this.$route.params.textId
      await Api.get('/texts/' + textId)
        .then(async response => {
          this.length = response.data.text.textLength
          // Using substring here to get only the year, month and day for the release date (YYYY-MM-DD)
          this.date = response.data.text.releaseDate.substring(0, 10)
          this.author = response.data.text.author.username
          this.flavors = response.data.text.flavorProfiles
          this.textures = response.data.text.textures
        })
        .catch(error => {
          console.error(error.response)
          this.show = false
        })
    }
  },
  // Before mount commands get executed once the website has built, but the components have not been loaded onto the browser yet
  beforeMount() {
    this.getText()
  }
}

</script>

<style>
/* The styles used here apply to the same IDs in the recipe info component too */

#recommendations, #information-box, #tags{
  color: var(--text);
  background-color: var(--secondary);
  border-color: var(--secondary) !important;
}
</style>
