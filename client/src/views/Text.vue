<template>
    <div>
        <h1 class="display-5 fw-bold">Text content test</h1>
        <p class="fs-4">Here is the text with ID {{ this.$route.params.textId }}:</p>
        <b-list-group>
          <b-list-group-item>Title: {{ title }}</b-list-group-item>
          <b-list-group-item>Body: {{ body }}</b-list-group-item>
          <b-list-group-item>Length: {{ length }} words</b-list-group-item>
          <b-list-group-item>Release date: {{ date }}</b-list-group-item>
          <b-list-group-item>Author: {{ author }}</b-list-group-item>
          <b-list-group-item>Flavors:
            <b-list-group-item v-for="flavor in this.flavors" :key="flavor"> {{ flavor }} </b-list-group-item>
          </b-list-group-item>
          <b-list-group-item>Textures:
            <b-list-group-item v-for="texture in this.textures" :key="texture"> {{ texture }} </b-list-group-item>
          </b-list-group-item>
        </b-list-group>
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

<style>
.btn_message {
  margin-bottom: 1em;
}
</style>
