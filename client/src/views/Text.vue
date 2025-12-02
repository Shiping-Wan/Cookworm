<template>
    <div>
      <!--Information panel-->
      <b-container class="text-auxiliary-data my-2 border border-2" v-show="show">
        <b-row class="mx-auto my-2 border">
          <b-col cols="6" class="mx-auto my-2" align-self="center">Recommendations placeholder</b-col>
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
        <b-row class="mx-auto my-2 border">
          <b-col class="mx-auto my-2">Flavors:
            <div v-for="flavor in this.flavors" :key="flavor">{{ flavor }}</div>
          </b-col>
          <b-col class="mx-auto my-2">Textures:
            <div v-for="texture in this.textures" :key="texture"> {{ texture }}</div>
          </b-col>
        </b-row>
      </b-container>

      <!--Titles-->
      <hr class="border-3">
      <!-- This title only shows up if there is an error, displaying the status code and message -->
      <h1 v-if="error.length" class="display-5 fw-bold">Error {{ status }} : {{ error }}</h1>
      <h1 class="display-5 fw-bold">{{ title }}</h1>
      <hr class="border-3">

      <!--Content-->
      <b-container class="text-start">{{ body }}</b-container>
  </div>
</template>

<script>
// @ is an alias for /src
import { Api } from '@/Api'

export default {
  name: 'text_content',
  data() {
    return {
      title: '',
      body: '',
      length: '',
      date: '',
      author: '',
      flavors: '',
      textures: '',
      error: '',
      status: '',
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

          this.title = response.data.text.textTitle
          this.body = response.data.text.textBody
          this.length = response.data.text.textLength
          // Using substring here to get only the year, month and day for the release date (YYYY-MM-DD)
          this.date = response.data.text.releaseDate.substring(0, 10)
          this.author = user.data.username
          this.flavors = response.data.text.flavorProfiles
          this.textures = response.data.text.textures
        })
        .catch(error => {
          console.error(error.response)
          this.error = error.response.data.error
          this.status = error.response.status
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
