<template>
    <div>
      <b-container class="text-auxiliary-data my-2 border border-2">
        <b-row>
          <b-col cols="6" class="mx-auto my-2 border">Recommendations placeholder</b-col>
          <b-col class="mx-auto my-2 border">Length: {{ length }} words</b-col>
          <b-col class="mx-auto my-2 border">Release date: {{ date }}</b-col>
          <b-col class="mx-auto my-2 border">Author: {{ author }}</b-col>
        </b-row>
        <b-row>
          <b-col class="mx-auto my-2 border">Flavors:
            <div v-for="flavor in this.flavors" :key="flavor">{{ flavor }}</div>
          </b-col>
          <b-col class="mx-auto my-2 border">Textures:
            <div v-for="texture in this.textures" :key="texture"> {{ texture }}</div>
          </b-col>
        </b-row>
      </b-container>

      <h1 class="display-5 fw-bold">{{ title }}</h1>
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
      textures: ''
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
        })
    }
  },
  // Before mount commands get executed once the website has built, but the components have not been loaded onto the browser yet
  beforeMount() {
    this.getText()
  }
}
</script>

<style >
.btn_message {
  margin-bottom: 1em;
}
</style>
