<template>
    <!--Information panel-->
      <b-container class="my-2 " v-show="show">
        <b-row class="mx-auto my-2 border rounded">
          <b-col cols="6" class="mx-auto my-2 table-responsive">
            <text-recommendations></text-recommendations>
          </b-col>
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
        <b-row class="mx-auto my-2 border rounded">
          <b-col class="mx-auto my-2">Flavors:
            <div v-for="flavor in this.flavors" :key="flavor">{{ flavor }}</div>
          </b-col>
          <b-col class="mx-auto my-2">Textures:
            <div v-for="texture in this.textures" :key="texture"> {{ texture }}</div>
          </b-col>
        </b-row>
      </b-container>
</template>

<script>
// @ is an alias for /src
import { Api } from '@/Api'
import TextRecommendations from './TextRecommendations.vue'

export default {
  components: { TextRecommendations },
  name: 'text_info',
  data() {
    return {
      length: '',
      date: '',
      author: '',
      flavors: '',
      textures: '',
      show: true // This variable is in charge of the auxiliary data being shown, as it needs to be hidden in case there is an error.
    }
  },
  methods: {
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
          this.author = user.data.username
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

<style scoped>
.table-responsive {
  max-height: 6rem;
}
</style>
